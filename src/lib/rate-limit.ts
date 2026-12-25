// In-memory limiter: fine for one server, and per-instance on serverless.
// Supabase Auth also rate-limits sign-ins. A shared store comes in Phase 8.
const attempts = new Map<string, number[]>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  if (attempts.size > 1000) {
    for (const [k, v] of attempts) {
      if (now - v[v.length - 1] > windowMs) attempts.delete(k);
    }
  }
  const recent = (attempts.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    attempts.set(key, recent);
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - recent[0])) / 1000) };
  }
  recent.push(now);
  attempts.set(key, recent);
  return { ok: true, retryAfter: 0 };
}