"use server";
import { requireAdmin } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { EXTENSIONS, UPLOAD_KINDS, isUploadKind } from "@/lib/storage";

type UploadUrlResult =
  | { ok: true; bucket: string; path: string; token: string; publicUrl: string }
  | { ok: false; error: string };

export async function createUploadUrl(
  kind: string,
  file: { type: string; size: number }
): Promise<UploadUrlResult> {
  if (!isUploadKind(kind)) return { ok: false, error: "Unknown upload type." };
  const rule = UPLOAD_KINDS[kind];

  if (!(rule.mimes as readonly string[]).includes(file.type)) {
    return { ok: false, error: "That file type isn't allowed here." };
  }
  if (!Number.isFinite(file.size) || file.size <= 0 || file.size > rule.maxBytes) {
    return { ok: false, error: `The file must be under ${rule.maxBytes / (1024 * 1024)} MB.` };
  }

  let session;
  try {
    session = await requireAdmin();
  } catch {
    return { ok: false, error: "You are not authorized to upload files." };
  }
  if (!rateLimit(`upload:${session.user.id}`, 60, 60_000).ok) {
    return { ok: false, error: "Too many uploads at once. Wait a moment and try again." };
  }

  // Server-chosen random name: no collisions, no path tricks, no overwrites.
  const path = `${crypto.randomUUID()}.${EXTENSIONS[file.type]}`;
  const bucket = session.supabase.storage.from(rule.bucket);
  const { data, error } = await bucket.createSignedUploadUrl(path);
  if (error || !data) {
    console.error("Signed upload URL failed:", error?.message);
    return { ok: false, error: "Could not start the upload. Please try again." };
  }

  return {
    ok: true,
    bucket: rule.bucket,
    path: data.path,
    token: data.token,
    publicUrl: bucket.getPublicUrl(path).data.publicUrl,
  };
}