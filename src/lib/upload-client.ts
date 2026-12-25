import { createClient } from "@/lib/supabase/client";
import { createUploadUrl } from "@/actions/uploads";
import { UPLOAD_KINDS, type UploadKind } from "@/lib/storage";

export async function uploadFile(
  kind: UploadKind,
  file: File
): Promise<{ url: string } | { error: string }> {
  const rule = UPLOAD_KINDS[kind];

  if (!(rule.mimes as readonly string[]).includes(file.type)) {
    return { error: "That file type isn't allowed here." };
  }
  if (file.size > rule.maxBytes) {
    return { error: `The file is too large. Maximum ${rule.maxBytes / (1024 * 1024)} MB.` };
  }

  const res = await createUploadUrl(kind, { type: file.type, size: file.size });
  if (!res.ok) return { error: res.error };

  const { error } = await createClient()
    .storage.from(res.bucket)
    .uploadToSignedUrl(res.path, res.token, file, { contentType: file.type });
  if (error) return { error: "Upload failed. Please try again." };

  return { url: res.publicUrl };
}