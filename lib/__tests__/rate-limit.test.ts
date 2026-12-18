import { beforeEach, describe, expect, it } from 'vitest'
import { rateLimit, resetRateLimits, clientIpFrom } from '../rate-limit'

const OPTS = { limit: 3, windowMs: 1000 }

describe('rateLimit', () => {
  beforeEach(resetRateLimits)

  it('allows requests up to the limit', () => {
    expect(rateLimit('a', OPTS, 0).ok).toBe(true)
    expect(rateLimit('a', OPTS, 1).ok).toBe(true)
    const third = rateLimit('a', OPTS, 2)
    expect(third.ok).toBe(true)
    expect(third.remaining).toBe(0)
  })

  it('blocks the request over the limit and reports retry-after', () => {
    rateLimit('a', OPTS, 0)
    rateLimit('a', OPTS, 1)
    rateLimit('a', OPTS, 2)
    const blocked = rateLimit('a', OPTS, 3)
    expect(blocked.ok).toBe(false)
    expect(blocked.retryAfterSeconds).toBeGreaterThanOrEqual(1)
  })

  it('slides the window: old requests expire', () => {
    rateLimit('a', OPTS, 0)
    rateLimit('a', OPTS, 10)
    rateLimit('a', OPTS, 20)
    expect(rateLimit('a', OPTS, 30).ok).toBe(false)
    // t=1005: the t=0 request has left the 1000ms window.
    expect(rateLimit('a', OPTS, 1005).ok).toBe(true)
  })

  it('tracks keys independently', () => {
    rateLimit('a', OPTS, 0)
    rateLimit('a', OPTS, 0)
    rateLimit('a', OPTS, 0)
    expect(rateLimit('a', OPTS, 0).ok).toBe(false)
    expect(rateLimit('b', OPTS, 0).ok).toBe(true)
  })
})

describe('clientIpFrom', () => {
  it('takes the first hop of x-forwarded-for', () => {
    const headers = new Headers({ 'x-forwarded-for': '203.0.113.7, 10.0.0.1' })
    expect(clientIpFrom(headers)).toBe('203.0.113.7')
  })

  it('falls back to x-real-ip, then "unknown"', () => {
    expect(clientIpFrom(new Headers({ 'x-real-ip': '203.0.113.9' }))).toBe('203.0.113.9')
    expect(clientIpFrom(new Headers())).toBe('unknown')
  })
})
