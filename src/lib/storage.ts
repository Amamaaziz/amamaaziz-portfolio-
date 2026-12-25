const MB = 1024 * 1024;
const IMAGES = ["image/jpeg", "image/png", "image/webp"] as const;

// These limits mirror the bucket settings from 002_storage.sql.
export const UPLOAD_KINDS = {
  avatar: { bucket: "avatars", maxBytes: 2 * MB, mimes: IMAGES },
  project: { bucket: "project-images", maxBytes: 5 * MB, mimes: IMAGES },
  certificate: { bucket: "certificates", maxBytes: 5 * MB, mimes: IMAGES },
  site: {
    bucket: "site-assets",
    maxBytes: 1 * MB,
    mimes: [...IMAGES, "image/svg+xml", "image/x-icon"],
  },
  resume: { bucket: "resumes", maxBytes: 5 * MB, mimes: ["application/pdf"] },
} as const;

export type UploadKind = keyof typeof UPLOAD_KINDS;

export const isUploadKind = (k: string): k is UploadKind =>
  Object.prototype.hasOwnProperty.call(UPLOAD_KINDS, k);

export const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/svg+xml": "svg",
  "image/x-icon": "ico",
  "application/pdf": "pdf",
};

const BUCKETS: string[] = Object.values(UPLOAD_KINDS).map((k) => k.bucket);

// Splits one of OUR public Storage URLs into bucket + path. Anything else returns null.
export function parseStorageUrl(url: string): { bucket: string; path: string } | null {
  const origin = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/+$/, "");
  if (!origin) return null;
  const base = `${origin}/storage/v1/object/public/`;
  if (!url.startsWith(base)) return null;
  const rest = url.slice(base.length);
  const slash = rest.indexOf("/");
  if (slash < 1) return null;
  const bucket = rest.slice(0, slash);
  let path: string;
  try {
    path = decodeURIComponent(rest.slice(slash + 1));
  } catch {
    return null;
  }
  if (!BUCKETS.includes(bucket) || !path || path.includes("..")) return null;
  return { bucket, path };
}

export const isStorageUrl = (url: string, bucket?: string) => {
  const parsed = parseStorageUrl(url);
  return !!parsed && (!bucket || parsed.bucket === bucket);
};