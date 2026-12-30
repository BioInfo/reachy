// A small limit per visitor, kept in memory. Each server instance counts on its
// own, so it slows one visitor down; it is not a hard cap.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 15;
const MAX_VISITORS = 5000;

const hits = new Map<string, { count: number; resetAt: number }>();

/** Counts one request. Returns 0 when it may go ahead, else the seconds to wait. */
export function checkRateLimit(visitor: string, now = Date.now()): number {
  if (hits.size >= MAX_VISITORS) {
    for (const [key, entry] of hits) if (entry.resetAt <= now) hits.delete(key);
    if (hits.size >= MAX_VISITORS) hits.clear();
  }

  const entry = hits.get(visitor);
  if (!entry || entry.resetAt <= now) {
    hits.set(visitor, { count: 1, resetAt: now + WINDOW_MS });
    return 0;
  }
  if (entry.count >= MAX_REQUESTS) return Math.ceil((entry.resetAt - now) / 1000);
  entry.count += 1;
  return 0;
}

/** Vercel sets these headers itself, so a visitor can't choose their own value there. */
export function visitorId(headers: Headers): string {
  return headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
}
