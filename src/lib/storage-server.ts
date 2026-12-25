import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { parseStorageUrl } from "@/lib/storage";

// Deletes files by their public URLs. Never throws, because a failed cleanup
// must not undo the change the admin just saved.
export async function removeStorageFiles(
  supabase: SupabaseClient,
  urls: (string | null | undefined)[]
) {
  const byBucket = new Map<string, string[]>();
  for (const url of urls) {
    const parsed = url ? parseStorageUrl(url) : null;
    if (parsed) byBucket.set(parsed.bucket, [...(byBucket.get(parsed.bucket) ?? []), parsed.path]);
  }
  for (const [bucket, paths] of byBucket) {
    const { error } = await supabase.storage.from(bucket).remove(paths);
    if (error) console.error(`Storage cleanup failed (${bucket}):`, error.message);
  }
}