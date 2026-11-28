/**
 * Per-IP sliding-window rate limit, in memory.
 *
 * Deliberately not backed by Redis: this protects one shared Gemini key for a
 * single classroom, the service runs as one instance, and losing the window on
 * a restart is harmless. If the deployment ever scales past one instance this
 * becomes per-instance, which is still enough to bound total spend.
 */

const WINDOW_MS = 60_000
const MAX_REQUESTS = Number(process.env.RATE_LIMIT_PER_MINUTE ?? 12)
/** Entries idle longer than this are dropped so the map can't grow forever. */
const SWEEP_AFTER_MS = 10 * 60_000

const hits = new Map<string, number[]>()
let lastSweep = Date.now()

export interface RateLimitResult {
  allowed: boolean
  remaining: number
  retryAfterSeconds: number
}

export function rateLimit(key: string): RateLimitResult {
  const now = Date.now()

  if (now - lastSweep > SWEEP_AFTER_MS) {
    sweep(now)
    lastSweep = now
  }

  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS)

  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent)
    const oldest = recent[0] ?? now
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000)),
    }
  }

  recent.push(now)
  hits.set(key, recent)
  return { allowed: true, remaining: MAX_REQUESTS - recent.length, retryAfterSeconds: 0 }
}

function sweep(now: number) {
  for (const [key, times] of hits) {
    if (times.every((t) => now - t > WINDOW_MS)) hits.delete(key)
  }
}
