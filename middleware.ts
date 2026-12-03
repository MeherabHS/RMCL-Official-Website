import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const SESSION_COOKIE = 'rmcl_admin_session'
const SESSION_MAX_AGE_MS = 60 * 60 * 8 * 1000
const encoder = new TextEncoder()

function getSecret(): string | null {
  const secret = process.env.SESSION_SECRET
  if (!secret || secret.length < 16) {
    return process.env.NODE_ENV === 'production'
      ? null
      : 'dev-only-fallback-secret-do-not-use-in-prod'
  }
  return secret
}

function hexToBytes(hex: string): Uint8Array {
  if (hex.length % 2 !== 0) return new Uint8Array()
  const bytes = new Uint8Array(hex.length / 2)
  for (let i = 0; i < bytes.length; i += 1) {
    bytes[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16)
  }
  return bytes
}

function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i]
  }
  return diff === 0
}

async function verifyToken(token: string): Promise<string | null> {
  const secret = getSecret()
  if (!secret) return null
  const lastDot = token.lastIndexOf('.')
  if (lastDot === -1 || lastDot === 0) return null
  const payload = token.substring(0, lastDot)
  const signature = token.substring(lastDot + 1)
  if (!signature) return null

  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const expected = await crypto.subtle.sign('HMAC', key, encoder.encode(payload))
  const expectedBytes = new Uint8Array(expected)
  const signatureBytes = hexToBytes(signature)
  if (!timingSafeEqual(signatureBytes, expectedBytes)) return null
  return payload
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Only protect /admin routes except /admin/login
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const token = request.cookies.get(SESSION_COOKIE)?.value
    if (!token) {
      const loginUrl = new URL('/admin/login', request.url)
      return NextResponse.redirect(loginUrl)
    }
    const payload = await verifyToken(token)
    if (!payload) {
      const loginUrl = new URL('/admin/login', request.url)
      return NextResponse.redirect(loginUrl)
    }
    // Extract payload and check expiry
    try {
      const data = JSON.parse(payload)
      if (Date.now() - data.iat > SESSION_MAX_AGE_MS || data.role !== 'admin') {
        const loginUrl = new URL('/admin/login', request.url)
        return NextResponse.redirect(loginUrl)
      }
    } catch {
      const loginUrl = new URL('/admin/login', request.url)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
