import { NextResponse } from 'next/server'
import { z } from 'zod'

export const runtime = 'nodejs'

const bodySchema = z.object({
  fullName: z.string().trim().min(1, 'Full name is required').max(200),
  organization: z.string().trim().min(1, 'Organization is required').max(300),
  email: z.string().trim().email('Invalid email').max(254),
  phone: z.string().trim().max(50).optional().or(z.literal('')),
  subject: z.string().trim().min(1, 'Subject is required').max(300),
  message: z.string().trim().min(1, 'Message is required').max(10_000),
})

const RATE_WINDOW_MS = 15 * 60 * 1000
const RATE_MAX = 5
const submissionBuckets = new Map<string, number[]>()

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown'
  return request.headers.get('x-real-ip') ?? 'unknown'
}

function allowRateLimit(ip: string): boolean {
  const now = Date.now()
  const stamps = submissionBuckets.get(ip) ?? []
  const recent = stamps.filter((t) => now - t < RATE_WINDOW_MS)
  if (recent.length >= RATE_MAX) return false
  recent.push(now)
  submissionBuckets.set(ip, recent)
  return true
}

function buildEmailText(fields: z.infer<typeof bodySchema>): string {
  const lines = [
    'New inquiry from the RMCL website contact form',
    '',
    `Full Name: ${fields.fullName}`,
    `Organization: ${fields.organization}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone?.trim() || '(not provided)'}`,
    `Subject: ${fields.subject}`,
    '',
    'Message:',
    fields.message,
    '',
    '—',
    'Sent via rmcl-official-platform /api/contact',
  ]
  return lines.join('\n')
}

function buildEmailHtml(fields: z.infer<typeof bodySchema>): string {
  const esc = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')

  return `<p style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.5;color:#0f172a;">
  <strong>New inquiry</strong> from the RMCL website contact form.</p>
  <table style="border-collapse:collapse;font-family:system-ui,sans-serif;font-size:14px;margin-top:16px;">
  <tr><td style="padding:8px 16px 8px 0;vertical-align:top;color:#64748b;">Full Name</td><td style="padding:8px 0;"><strong>${esc(fields.fullName)}</strong></td></tr>
  <tr><td style="padding:8px 16px 8px 0;vertical-align:top;color:#64748b;">Organization</td><td style="padding:8px 0;">${esc(fields.organization)}</td></tr>
  <tr><td style="padding:8px 16px 8px 0;vertical-align:top;color:#64748b;">Email</td><td style="padding:8px 0;"><a href="mailto:${esc(fields.email)}">${esc(fields.email)}</a></td></tr>
  <tr><td style="padding:8px 16px 8px 0;vertical-align:top;color:#64748b;">Phone</td><td style="padding:8px 0;">${esc(fields.phone?.trim() || '(not provided)')}</td></tr>
  <tr><td style="padding:8px 16px 8px 0;vertical-align:top;color:#64748b;">Subject</td><td style="padding:8px 0;">${esc(fields.subject)}</td></tr>
  </table>
  <p style="font-family:system-ui,sans-serif;font-size:14px;margin-top:20px;color:#64748b;">Message</p>
  <div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.6;color:#0f172a;white-space:pre-wrap;border-left:3px solid #38BDF8;padding-left:12px;">${esc(fields.message)}</div>
  <p style="font-family:system-ui,sans-serif;font-size:12px;color:#94a3b8;margin-top:24px;">Sent via RMCL website — do not reply to this automated message.</p>`
}

export async function POST(request: Request) {
  let json: Record<string, unknown>
  try {
    json = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  // Honeypot — bots fill hidden fields
  const gotcha = json._gotcha
  if (typeof gotcha === 'string' && gotcha.trim().length > 0) {
    return NextResponse.json({ ok: true })
  }

  const parsed = bodySchema.safeParse(json)
  if (!parsed.success) {
    const first = parsed.error.flatten().fieldErrors
    const msg =
      Object.values(first).flat()[0] ?? 'Please check your form fields and try again.'
    return NextResponse.json({ error: msg }, { status: 400 })
  }

  const ip = getClientIp(request)
  if (!allowRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many submissions. Please try again later.' },
      { status: 429 },
    )
  }

  // ── Brevo Transactional Email API ────────────────────────────────────────────
  // Uses HTTPS (not SMTP) — works on DigitalOcean where outbound SMTP is blocked.
  const apiKey = process.env.BREVO_API_KEY
  const receiver = process.env.CONTACT_RECEIVER || 'info@rm-consultants.asia'
  const senderName = 'RMCL Website'
  const senderEmail = process.env.SMTP_FROM
    ? process.env.SMTP_FROM.replace(/^.*<(.+)>$/, '$1').trim()
    : 'info@rm-consultants.asia'

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          'Mail is not configured on this server. Please try again later or email info@rm-consultants.asia directly.',
      },
      { status: 503 },
    )
  }

  const fields = parsed.data
  const mailSubject = `New RMCL Website Inquiry – ${fields.subject}`

  const brevoPayload = {
    sender: { name: senderName, email: senderEmail },
    to: [{ email: receiver }],
    replyTo: { email: fields.email, name: fields.fullName },
    subject: mailSubject,
    textContent: buildEmailText(fields),
    htmlContent: buildEmailHtml(fields),
  }

  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify(brevoPayload),
    })

    if (!res.ok) {
      const errBody = await res.text()
      console.error('[contact] Brevo API error', res.status, errBody)
      return NextResponse.json(
        { error: 'Could not send your message. Please try again or email us directly.' },
        { status: 502 },
      )
    }
  } catch (err) {
    console.error('[contact] Brevo fetch error', err)
    return NextResponse.json(
      { error: 'Could not send your message. Please try again or email us directly.' },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
