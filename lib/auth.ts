import { cookies } from 'next/headers'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'

const SESSION_COOKIE = 'rmcl_admin_session'
const SESSION_MAX_AGE = 60 * 60 * 8 // 8 hours
const BCRYPT_ROUNDS = 12
const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  // 'lax' allows the cookie to be sent on same-site navigations and
  // same-origin fetch() calls from the admin dashboard.
  // 'strict' was blocking admin API calls when behind a reverse proxy.
  sameSite: 'lax' as const,
  path: '/',
}

function getSecret(): string {
  const secret = process.env.SESSION_SECRET
  if (!secret || secret.length < 16) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('SESSION_SECRET must be set and at least 16 characters in production')
    }
    return 'dev-only-fallback-secret-do-not-use-in-prod'
  }
  return secret
}

function sign(payload: string): string {
  const hmac = crypto.createHmac('sha256', getSecret())
  hmac.update(payload)
  return `${payload}.${hmac.digest('hex')}`
}

function verify(token: string): string | null {
  const lastDot = token.lastIndexOf('.')
  if (lastDot === -1) return null
  const payload = token.substring(0, lastDot)
  const expected = sign(payload)
  // Use timing-safe comparison to prevent timing attacks
  if (token.length !== expected.length) return null
  const tokenBuf = Buffer.from(token)
  const expectedBuf = Buffer.from(expected)
  if (!crypto.timingSafeEqual(tokenBuf, expectedBuf)) return null
  return payload
}

/**
 * Hash a password using bcrypt (preferred).
 */
export function hashPassword(password: string): string {
  return bcrypt.hashSync(password, BCRYPT_ROUNDS)
}

/**
 * Verify a password against a bcrypt hash (preferred) or legacy scrypt hash.
 * Legacy scrypt format: salt:hash (both hex-encoded).
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  if (storedHash.startsWith('$2a$') || storedHash.startsWith('$2b$') || storedHash.startsWith('$2y$')) {
    try {
      return bcrypt.compareSync(password, storedHash)
    } catch {
      return false
    }
  }

  const [salt, hash] = storedHash.split(':')
  if (!salt || !hash) return false
  const derivedHash = crypto.scryptSync(password, salt, 64).toString('hex')
  // Use timing-safe comparison
  if (derivedHash.length !== hash.length) return false
  return crypto.timingSafeEqual(Buffer.from(derivedHash), Buffer.from(hash))
}

/**
 * Validate admin credentials.
 * Supports both:
 * 1. ADMIN_PASSWORD_HASH (bcrypt preferred; scrypt legacy) — preferred for production
 * 2. ADMIN_PASSWORD (plaintext) — fallback for development
 */
export function validateCredentials(email: string, password: string): boolean {
  const adminEmail = process.env.ADMIN_EMAIL
  if (!adminEmail) return false

  // Constant-time email comparison
  const emailMatch = email.length === adminEmail.length &&
    crypto.timingSafeEqual(Buffer.from(email), Buffer.from(adminEmail))
  if (!emailMatch) return false

  // Prefer hash-based comparison
  const passwordHash = process.env.ADMIN_PASSWORD_HASH
  if (passwordHash) {
    return verifyPassword(password, passwordHash)
  }

  // Fallback to plaintext comparison
  // Allowed in production too (with a console warning) so AAPanel deployments
  // without a pre-hashed password still work. Set ADMIN_PASSWORD_HASH to silence warning.
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminPassword) return false

  if (process.env.NODE_ENV === 'production') {
    console.warn(
      '[RMCL] WARNING: Using plaintext ADMIN_PASSWORD in production. ' +
      'Set ADMIN_PASSWORD_HASH for better security. See DOCUMENTATION.md.'
    )
  }

  // Constant-time comparison for plaintext password
  if (password.length !== adminPassword.length) return false
  return crypto.timingSafeEqual(Buffer.from(password), Buffer.from(adminPassword))
}

export async function createSession(): Promise<void> {
  const payload = JSON.stringify({ role: 'admin', iat: Date.now() })
  const token = sign(payload)
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, token, {
    ...SESSION_COOKIE_OPTIONS,
    maxAge: SESSION_MAX_AGE,
  })
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, '', {
    ...SESSION_COOKIE_OPTIONS,
    maxAge: 0,
  })
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (!token) return false
  const payload = verify(token)
  if (!payload) return false
  try {
    const data = JSON.parse(payload)
    // Check if session is expired
    if (Date.now() - data.iat > SESSION_MAX_AGE * 1000) return false
    return data.role === 'admin'
  } catch {
    return false
  }
}
