"use server";
import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/activity";
import { isStorageUrl } from "@/lib/storage";
import { removeStorageFiles } from "@/lib/storage-server";
import type { ActionResult } from "@/types/actions";

async function setResume(url: string | null): Promise<ActionResult> {
  let session;
  try {
    session = await requireAdmin();
  } catch {
    return { ok: false, error: "You are not authorized to do that." };
  }
  const { supabase, user } = session;

  if (url !== null && !isStorageUrl(url, "resumes")) {
    return { ok: false, error: "Invalid file link." };
  }

  const { data: row } = await supabase
    .from("profiles").select("id, resume_url").eq("singleton", true).maybeSingle();
  if (!row) return { ok: false, error: "Save your profile first, then add a resume." };

  const { error } = await supabase.from("profiles").update({ resume_url: url }).eq("id", row.id);
  if (error) {
    console.error("Resume update failed:", error.code, error.message);
    return { ok: false, error: "Could not save the resume. Please try again." };
  }

  // Remove the previous file only after the new link is safely saved.
  if (row.resume_url && row.resume_url !== url) {
    await removeStorageFiles(supabase, [row.resume_url]);
  }
  await logActivity(supabase, user.id, url ? "upload" : "delete", "resume", row.id);
  updateTag("profile");
  revalidatePath("/admin", "layout");
  return { ok: true };
}

export async function saveResume(url: string): Promise<ActionResult> {
  return setResume(url);
}

export async function deleteResume(): Promise<ActionResult> {
  return setResume(null);
}