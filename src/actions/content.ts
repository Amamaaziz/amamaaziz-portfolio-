"use server";
import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/activity";
import { rateLimit } from "@/lib/rate-limit";
import { removeStorageFiles } from "@/lib/storage-server";
import { ENTITIES, isEntityKey, type EntityConfig, type EntityKey } from "@/lib/entities";
import type { ActionResult } from "@/types/actions";

const uuid = z.string().uuid();

type AdminContext = Awaited<ReturnType<typeof requireAdmin>>;

type Guarded =
  | { ok: false; error: string }
  | ({ ok: true; entity: EntityKey; cfg: EntityConfig } & AdminContext);

// Auth + validation of the entity key + rate limit, shared by every action.
async function guard(entity: string): Promise<Guarded> {
  if (!isEntityKey(entity)) return { ok: false, error: "Unknown content type." };

  let session: AdminContext;
  try {
    session = await requireAdmin();
  } catch {
    return { ok: false, error: "You are not authorized to do that." };
  }

  if (!rateLimit(`admin:${session.user.id}`, 120, 60_000).ok) {
    return { ok: false, error: "Too many changes too quickly. Wait a moment and try again." };
  }

  const cfg: EntityConfig = ENTITIES[entity];
  return { ok: true, entity, cfg, ...session };
}

// Refresh the public cache tags, and re-render admin pages (totals, lists).
function refresh(tags: readonly string[]) {
  for (const t of tags) updateTag(t);
  revalidatePath("/admin", "layout");
}

function dbMessage(error: { code?: string; message: string }) {
  console.error("Content action failed:", error.code, error.message);
  switch (error.code) {
    case "23505": return "That value is already in use.";
    case "23502": return "A required value is missing. Complete your profile first.";
    case "23514": return "A value isn't allowed. Check lengths, links and formats.";
    case "42501": return "You don't have permission to do that.";
    default: return "Something went wrong. Please try again.";
  }
}

// Empty strings become NULL so optional columns and URL checks behave.
const emptyToNull = (obj: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, v === "" ? null : v]));

// File URLs found in text columns and text[] columns.
const collectFiles = (row: Record<string, unknown> | null | undefined, cols: readonly string[]) =>
  cols.flatMap((c) => {
    const v = row?.[c];
    if (Array.isArray(v)) return v.filter((x): x is string => typeof x === "string" && x !== "");
    return typeof v === "string" && v ? [v] : [];
  });

async function readFiles(
  supabase: AdminContext["supabase"],
  cfg: EntityConfig,
  id: string | null
): Promise<string[]> {
  if (!cfg.files?.length) return [];
  let query = supabase.from(cfg.table).select(cfg.files.join(","));
  query = cfg.singleton ? query.eq("singleton", true) : query.eq("id", id ?? "");
  const { data } = await query.maybeSingle();
  return collectFiles(data as unknown as Record<string, unknown> | null, cfg.files);
}

export async function saveEntity(
  entity: string,
  id: string | null,
  input: unknown
): Promise<ActionResult> {
  const g = await guard(entity);
  if (!g.ok) return { ok: false, error: g.error };
  const { cfg, supabase, user } = g;

  const parsed = cfg.schema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (!(key in fieldErrors)) fieldErrors[key] = issue.message;
    }
    return { ok: false, error: "Please fix the highlighted fields.", fieldErrors };
  }
  const values = emptyToNull(parsed.data as Record<string, unknown>);

  if (id && !uuid.safeParse(id).success) return { ok: false, error: "Invalid record." };

  // Remember the files this record uses now, so replaced ones can be deleted.
  const oldFiles = cfg.singleton || id ? await readFiles(supabase, cfg, id) : [];

  let entityId: string | null = id;
  let error: { code?: string; message: string } | null = null;

  if (cfg.singleton) {
    const { data: existing } = await supabase
      .from(cfg.table).select("id").eq("singleton", true).maybeSingle();
    if (existing) {
      entityId = existing.id;
      ({ error } = await supabase.from(cfg.table).update(values).eq("id", existing.id));
    } else {
      const res = await supabase.from(cfg.table).insert(values).select("id").single();
      error = res.error;
      entityId = res.data?.id ?? null;
    }
  } else if (id) {
    ({ error } = await supabase.from(cfg.table).update(values).eq("id", id));
  } else {
    if (cfg.orderable) {
      const { data: last } = await supabase
        .from(cfg.table).select("sort_order")
        .order("sort_order", { ascending: false }).limit(1).maybeSingle();
      values.sort_order = (last?.sort_order ?? 0) + 1;
    }
    const res = await supabase.from(cfg.table).insert(values).select("id").single();
    error = res.error;
    entityId = res.data?.id ?? null;
  }

  if (error) return { ok: false, error: dbMessage(error) };

  if (oldFiles.length) {
    const kept = new Set(collectFiles(values, cfg.files ?? []));
    await removeStorageFiles(supabase, oldFiles.filter((u) => !kept.has(u)));
  }

  await logActivity(
    supabase, user.id, id || cfg.singleton ? "update" : "create", g.entity, entityId ?? undefined
  );
  refresh(cfg.tags);
  return { ok: true };
}

export async function deleteEntity(entity: string, id: string): Promise<ActionResult> {
  const g = await guard(entity);
  if (!g.ok) return { ok: false, error: g.error };
  if (g.cfg.singleton) return { ok: false, error: "This can't be deleted." };
  if (!uuid.safeParse(id).success) return { ok: false, error: "Invalid record." };

  const files = await readFiles(g.supabase, g.cfg, id);
  const { error } = await g.supabase.from(g.cfg.table).delete().eq("id", id);
  if (error) return { ok: false, error: dbMessage(error) };

  await removeStorageFiles(g.supabase, files);
  await logActivity(g.supabase, g.user.id, "delete", g.entity, id);
  refresh(g.cfg.tags);
  return { ok: true };
}

export async function reorderEntities(entity: string, ids: string[]): Promise<ActionResult> {
  const g = await guard(entity);
  if (!g.ok) return { ok: false, error: g.error };
  if (!g.cfg.orderable) return { ok: false, error: "This can't be reordered." };

  const parsed = z.array(z.string().uuid()).max(200).safeParse(ids);
  if (!parsed.success) return { ok: false, error: "Invalid order." };

  const results = await Promise.all(
    parsed.data.map((rowId, i) =>
      g.supabase.from(g.cfg.table).update({ sort_order: i + 1 }).eq("id", rowId)
    )
  );
  const failed = results.find((r) => r.error);
  if (failed?.error) return { ok: false, error: dbMessage(failed.error) };

  await logActivity(g.supabase, g.user.id, "update", g.entity, undefined, { reordered: true });
  refresh(g.cfg.tags);
  return { ok: true };
}

export async function toggleField(
  entity: string,
  id: string,
  field: string,
  value: boolean
): Promise<ActionResult> {
  const g = await guard(entity);
  if (!g.ok) return { ok: false, error: g.error };
  const allowed = g.cfg.toggles ?? [];
  if (!allowed.includes(field)) return { ok: false, error: "That setting can't be changed." };
  if (!uuid.safeParse(id).success || typeof value !== "boolean") {
    return { ok: false, error: "Invalid request." };
  }

  const { error } = await g.supabase.from(g.cfg.table).update({ [field]: value }).eq("id", id);
  if (error) return { ok: false, error: dbMessage(error) };

  await logActivity(g.supabase, g.user.id, "update", g.entity, id, { [field]: value });
  refresh(g.cfg.tags);
  return { ok: true };
}