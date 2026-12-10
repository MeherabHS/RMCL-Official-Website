/**
 * CSRF protection utilities.
 * Validates that mutating requests (POST/PUT/DELETE) originate from the same site.
 */
import { NextRequest } from 'next/server'

/**
 * Verify that a request's Origin or Referer header matches the expected host.
 * Returns true if the request is safe (same-origin), false if cross-origin.
 */
export function verifyCsrf(request: NextRequest): boolean {
  const origin = request.headers.get('origin')
  const referer = request.headers.get('referer')
  const host = request.headers.get('host')

  if (!host) return false

  // Normalize host (strip port for comparison)
  const expectedHosts = [
    host,
    `https://${host}`,
    `http://${host}`,
  ]

  // Check Origin header first (most reliable)
  if (origin) {
    try {
      const originUrl = new URL(origin)
      const originHost = originUrl.host
      return originHost === host
    } catch {
      return false
    }
  }

  // Fall back to Referer header
  if (referer) {
    try {
      const refererUrl = new URL(referer)
      const refererHost = refererUrl.host
      return refererHost === host
    } catch {
      return false
    }
  }

  // If neither Origin nor Referer is present, allow the request
  // (some browsers don't send these for same-origin requests)
  // But only for non-production or if the request is from a known safe context
  if (process.env.NODE_ENV !== 'production') {
    return true
  }

  // In production, reject requests without Origin or Referer for safety
  // Exception: allow if it's a server-side fetch (no browser headers)
  const userAgent = request.headers.get('user-agent') || ''
  if (!userAgent || userAgent.includes('node')) {
    return true
  }

  return false
}

/**
 * Client IP for rate limiting. Prefers X-Real-IP, which nginx sets from $remote_addr
 * (see README), then the LAST X-Forwarded-For hop (added by our proxy). The first
 * X-Forwarded-For entry is client-supplied, so keying on it lets attackers dodge limits.
 */
export function clientIp(request: Request): string {
  const realIp = request.headers.get('x-real-ip')?.trim()
  if (realIp) return realIp
  const hops = request.headers.get('x-forwarded-for')?.split(',') ?? []
  return hops[hops.length - 1]?.trim() || 'unknown'
}

/**
 * Rate limiter for general API endpoints.
 * Uses in-memory store (suitable for single-instance deployments).
 */
const rateLimitStore = new Map<string, { count: number; resetAt: number }>()

export function rateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; remaining: number } {
  const now = Date.now()
  const record = rateLimitStore.get(key)

  // Clean up expired entries periodically
  if (rateLimitStore.size > 10000) {
    for (const [k, v] of rateLimitStore.entries()) {
      if (now > v.resetAt) rateLimitStore.delete(k)
    }
  }

  if (!record || now > record.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true, remaining: maxRequests - 1 }
  }

  if (record.count >= maxRequests) {
    return { allowed: false, remaining: 0 }
  }

  record.count++
  return { allowed: true, remaining: maxRequests - record.count }
}
