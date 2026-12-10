import { NextRequest, NextResponse } from 'next/server'
import { validateCredentials, createSession } from '@/lib/auth'
import { loginSchema } from '@/lib/validations'
import { verifyCsrf, rateLimit, clientIp } from '@/lib/security'

export async function POST(request: NextRequest) {
  const ip = clientIp(request)

  // CSRF check
  if (!verifyCsrf(request)) {
    return NextResponse.json(
      { error: 'Invalid credentials' },
      { status: 403 }
    )
  }

  // Rate limiting: 5 attempts per 15 minutes per IP
  const { allowed } = rateLimit(`login:${ip}`, 5, 15 * 60 * 1000)
  // Site-wide cap: stops brute force spread across many IPs (one admin account only).
  const { allowed: globalAllowed } = rateLimit('login:all', 30, 15 * 60 * 1000)
  if (!allowed || !globalAllowed) {
    return NextResponse.json(
      { error: 'Invalid credentials' },
      { status: 429 }
    )
  }

  try {
    const body = await request.json()

    // Validate input with Zod
    const parsed = loginSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 400 }
      )
    }

    const { email, password } = parsed.data

    if (!validateCredentials(email, password)) {
      // Generic error — do not reveal whether email or password is wrong
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    await createSession()

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: 'Invalid credentials' },
      { status: 400 }
    )
  }
}
