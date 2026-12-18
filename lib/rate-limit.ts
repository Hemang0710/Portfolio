/**
 * rate-limit.ts — sliding-window rate limiter for the API routes.
 *
 * In-memory by design: this site runs as a single small deployment and the
 * limiter's job is to blunt abuse (form spam, chat flooding), not to be a
 * distributed quota system. On serverless platforms each warm instance keeps
 * its own window, which still caps per-instance abuse. If this ever needs to
 * be exact across instances, swap the Map for Upstash Redis — the call sites
 * only depend on `rateLimit()`'s signature.
 */

type RateLimitResult = {
  ok: boolean
  /** Requests left in the current window (0 when blocked). */
  remaining: number
  /** Seconds until the oldest request leaves the window (only when blocked). */
  retryAfterSeconds: number
}

const buckets = new Map<string, number[]>()

/** Drop empty buckets occasionally so long-running servers don't accumulate
 *  one array per IP forever. Runs inline (no timers) to stay serverless-safe. */
let opsSinceSweep = 0
function sweep(windowMs: number, now: number) {
  if (++opsSinceSweep < 500) return
  opsSinceSweep = 0
  buckets.forEach((timestamps, key) => {
    if (timestamps.length === 0 || now - timestamps[timestamps.length - 1] > windowMs) {
      buckets.delete(key)
    }
  })
}

export function rateLimit(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number },
  now: number = Date.now(),
): RateLimitResult {
  sweep(windowMs, now)

  const cutoff = now - windowMs
  const timestamps = (buckets.get(key) ?? []).filter((t) => t > cutoff)

  if (timestamps.length >= limit) {
    buckets.set(key, timestamps)
    const retryAfterSeconds = Math.max(1, Math.ceil((timestamps[0] + windowMs - now) / 1000))
    return { ok: false, remaining: 0, retryAfterSeconds }
  }

  timestamps.push(now)
  buckets.set(key, timestamps)
  return { ok: true, remaining: limit - timestamps.length, retryAfterSeconds: 0 }
}

/** Test hook: reset all windows. */
export function resetRateLimits() {
  buckets.clear()
}

/**
 * Best-effort client identity for rate limiting. `x-forwarded-for` is set by
 * the hosting proxy (Vercel/nginx); we take the first hop. Never trusted for
 * anything security-critical — only for abuse throttling.
 */
export function clientIpFrom(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first
  }
  return headers.get('x-real-ip') ?? 'unknown'
}
