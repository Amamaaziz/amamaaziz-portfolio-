import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

export type ActivityAction = "create" | "update" | "delete" | "login" | "logout" | "upload";

export async function logActivity(
  supabase: SupabaseClient,
  adminId: string,
  action: ActivityAction,
  entityType: string,
  entityId?: string,
  details: Record<string, unknown> = {}
) {
  const { error } = await supabase.from("admin_activity_logs").insert({
    admin_id: adminId,
    action,
    entity_type: entityType,
    entity_id: entityId ?? null,
    details,
  });
  // Logging must never break the action it describes.
  if (error) console.error("Activity log failed:", error.message);
}