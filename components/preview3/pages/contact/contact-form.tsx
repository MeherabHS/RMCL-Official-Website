'use client'

import { useRef, useState } from 'react'
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react'

/**
 * POSTs fullName, organization, email, phone, subject, message and the _gotcha honeypot as JSON to /api/contact.
 * On the server nginx answers that itself and sends the email through Brevo (deploy/rmcl-contact.js); the
 * Brevo key stays on the server. Field rules mirror that script's checks.
 */
type Fields = { fullName: string; organization: string; email: string; phone: string; subject: string; message: string }
const empty: Fields = { fullName: '', organization: '', email: '', phone: '', subject: '', message: '' }
type Errors = Partial<Record<keyof Fields, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  const t = (s: string) => s.trim()
  if (!t(f.fullName)) e.fullName = 'Full name is required'
  else if (t(f.fullName).length > 200) e.fullName = 'Full name must be 200 characters or fewer'
  if (!t(f.organization)) e.organization = 'Organization is required'
  else if (t(f.organization).length > 300) e.organization = 'Organization must be 300 characters or fewer'
  if (!t(f.email)) e.email = 'Email address is required'
  else if (!EMAIL.test(t(f.email)) || t(f.email).length > 254) e.email = 'Enter a valid email address, like you@organization.org'
  if (t(f.phone).length > 50) e.phone = 'Phone number must be 50 characters or fewer'
  if (!t(f.subject)) e.subject = 'Subject is required'
  else if (t(f.subject).length > 300) e.subject = 'Subject must be 300 characters or fewer'
  if (!t(f.message)) e.message = 'Message is required'
  else if (t(f.message).length > 10_000) e.message = 'Message must be 10,000 characters or fewer'
  return e
}

const inputCls =
  'block w-full rounded-[14px] border bg-white px-4 text-[17px] text-[#071A3D] placeholder:text-[#8A98B2] transition-colors focus:border-[#1E90FF] focus:outline-none focus:ring-4 focus:ring-[#1E90FF]/15'

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-[15px] font-semibold text-[#071A3D]">
        {label}
        {required ? <span className="text-[#1E90FF]"> *</span> : <span className="font-normal text-[#5B6782]"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-[14.5px] font-medium text-[#C62828]">
          {error}
        </p>
      )}
    </div>
  )
}

export default function ContactForm() {
  const [form, setForm] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setServerError(null)
    const found = validate(form)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, phone: form.phone || '', _gotcha: honeypot }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      // Only an explicit { ok: true } counts as sent (a redirect or an HTML page is a failure)
      if (!res.ok || data.ok !== true) {
        setStatus('error')
        setServerError(data.error || 'We could not send your message because the server did not respond. Please try again, or email info@rm-consultants.asia directly.')
        return
      }
      setStatus('success')
      setForm(empty)
      setHoneypot('')
    } catch {
      setStatus('error')
      setServerError('Could not reach the server. Please check your connection and try again.')
    }
  }

  const props = (k: keyof Fields) => ({
    id: `c-${k}`,
    name: k,
    value: form[k],
    onChange: set(k),
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `c-${k}-error` : undefined,
    className: `${inputCls} ${k === 'message' ? 'min-h-40 resize-y py-3' : 'h-14'} ${errors[k] ? 'border-[#C62828]' : 'border-[#C9D4E5]'}`,
  })

  if (status === 'success') {
    return (
      <div role="status" className="r3-glass rounded-[22px] p-8 md:p-10">
        <CheckCircle2 className="h-10 w-10 text-[#1E90FF]" aria-hidden />
        <h3 className="display mt-6 text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-[#071A3D]">Inquiry received</h3>
        <p className="mt-3 max-w-[32rem] text-[17px] leading-[1.65] text-[#3D4A63]">
          Your inquiry has been submitted successfully. RMCL will contact you shortly.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="r3-link mt-6 inline-flex min-h-11 items-center text-[16px] font-semibold text-[#071A3D]">
          Send another inquiry
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative grid gap-6">
      {/* Honeypot: hidden from people; if filled, the API discards the message */}
      <div className="absolute -m-px h-px w-px overflow-hidden whitespace-nowrap border-0 p-0 opacity-0" aria-hidden="true">
        <label htmlFor="c-gotcha">Company fax</label>
        <input id="c-gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      {status === 'error' && serverError && (
        <p role="alert" className="rounded-[14px] border border-[#C62828]/30 bg-[#FDECEC] px-5 py-4 text-[15.5px] font-medium text-[#8E1C1C]">
          {serverError}
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="c-fullName" label="Full name" required error={errors.fullName}>
          <input type="text" autoComplete="name" placeholder="e.g. Dr. Aisha Rahman" {...props('fullName')} />
        </Field>
        <Field id="c-organization" label="Organization" required error={errors.organization}>
          <input type="text" autoComplete="organization" placeholder="e.g. Ministry of Health" {...props('organization')} />
        </Field>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="c-email" label="Email address" required error={errors.email}>
          <input type="email" autoComplete="email" inputMode="email" placeholder="you@organization.org" {...props('email')} />
        </Field>
        <Field id="c-phone" label="Phone number" error={errors.phone}>
          <input type="tel" autoComplete="tel" placeholder="+880 ..." {...props('phone')} />
        </Field>
      </div>
      <Field id="c-subject" label="Subject" required error={errors.subject}>
        <input type="text" placeholder="Subject of your inquiry" {...props('subject')} />
      </Field>
      <Field id="c-message" label="Message" required error={errors.message}>
        <textarea rows={5} placeholder="Briefly describe your project, timeline, and objectives." {...props('message')} />
      </Field>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[14.5px] text-[#5B6782]">
          Fields marked <span className="text-[#1E90FF]">*</span> are required.
        </p>
        <button type="submit" disabled={status === 'sending'} className="r3-btn r3-btn-dark justify-center disabled:cursor-not-allowed disabled:opacity-70">
          {status === 'sending' ? 'Sending…' : 'Submit inquiry'}
          <span className="r3-btn-dot" aria-hidden>
            {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}
          </span>
        </button>
      </div>
    </form>
  )
}
