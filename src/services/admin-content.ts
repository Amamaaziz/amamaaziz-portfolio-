import "server-only";
import { connection } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { ENTITIES, type EntityConfig, type EntityKey } from "@/lib/entities";

export async function getAdminRows<T>(entity: EntityKey): Promise<T[]> {
  await connection();
  const { supabase } = await requireAdmin();
  const cfg: EntityConfig = ENTITIES[entity];

  let query = supabase.from(cfg.table).select("*");
  for (const col of cfg.order ?? ["created_at"]) {
    const desc = col.startsWith("-");
    query = query.order(desc ? col.slice(1) : col, { ascending: !desc });
  }
  const { data, error } = await query;
  if (error) throw new Error(`Admin list (${entity}): ${error.message}`);
  return (data ?? []) as T[];
}

export async function getAdminSingleton<T>(entity: EntityKey): Promise<T | null> {
  await connection();
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from(ENTITIES[entity].table).select("*").eq("singleton", true).maybeSingle();
  if (error) throw new Error(`Admin record (${entity}): ${error.message}`);
  return (data as T | null) ?? null;
}