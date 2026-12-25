"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { changePasswordSchema, loginSchema } from "@/validations/auth";
import { rateLimit } from "@/lib/rate-limit";
import { logActivity } from "@/lib/activity";
import { requireAdmin } from "@/lib/auth";
import type { ActionResult } from "@/types/actions";

// Only ever redirect to a path inside /admin (blocks open-redirect tricks).
const safeNext = (n?: string) =>
  n && /^\/admin(\/[\w\-./]*)?$/.test(n) && !n.includes("..") ? n : "/admin";

export async function loginAction(input: unknown): Promise<{ error: string }> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) return { error: "Please enter a valid email and password." };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const limit = rateLimit(`login:${ip}`, 8, 15 * 60 * 1000);
  if (!limit.ok) {
    return { error: `Too many attempts. Try again in ${Math.ceil(limit.retryAfter / 60)} minute(s).` };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });
  // One message for every failure so it doesn't reveal which emails exist.
  if (error || !data.user) return { error: "Invalid email or password." };

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (isAdmin !== true) {
    await supabase.auth.signOut();
    return { error: "This account does not have admin access." };
  }

  await logActivity(supabase, data.user.id, "login", "session");
  redirect(safeNext(parsed.data.next));
}

export async function logoutAction() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) await logActivity(supabase, user.id, "logout", "session");
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function changePasswordAction(input: unknown): Promise<ActionResult> {
  const parsed = changePasswordSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (!(key in fieldErrors)) fieldErrors[key] = issue.message;
    }
    return { ok: false, error: "Please fix the highlighted fields.", fieldErrors };
  }

  let session;
  try {
    session = await requireAdmin();
  } catch {
    return { ok: false, error: "You are not authorized to do that." };
  }

  if (!rateLimit(`pw:${session.user.id}`, 5, 15 * 60 * 1000).ok) {
    return { ok: false, error: "Too many attempts. Please wait a few minutes and try again." };
  }

  const { error } = await session.supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    console.error("Password update failed:", error.message);
    return { ok: false, error: error.message || "Could not update your password." };
  }

  await logActivity(session.supabase, session.user.id, "update", "admin_password");
  return { ok: true };
}