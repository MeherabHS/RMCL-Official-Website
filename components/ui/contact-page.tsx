'use client'

import React, { useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import {
  Mail,
  Phone,
  Copy,
  Check as CheckIcon,
  CheckCircle,
  CheckCircle2,
  Send,
  ArrowRight,
} from 'lucide-react'

// ── Animation variants ────────────────────────────────────────────────────────

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1 } },
}

// ── Static data ───────────────────────────────────────────────────────────────

const supportAreas = [
  'Research design and evaluation assignments',
  'Public health and health systems studies',
  'Monitoring, evaluation and learning (MEL)',
  'Gender, GBV and social protection programs',
  'Climate, livelihoods and sustainable development',
  'Data analytics and digital systems',
  'Proposal development and technical writing',
  'Capacity building and training',
]

// ── Types ─────────────────────────────────────────────────────────────────────

type FormState = {
  fullName: string
  organization: string
  email: string
  phone: string
  subject: string
  message: string
}

const emptyForm: FormState = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

// ── Component ─────────────────────────────────────────────────────────────────

export function ContactPage() {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [honeypot, setHoneypot] = useState('')
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitStatus('idle')
    setErrorMessage(null)
    setIsSubmitting(true)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName,
          organization: form.organization,
          email: form.email,
          phone: form.phone || '',
          subject: form.subject,
          message: form.message,
          _gotcha: honeypot,
        }),
      })

      const data = (await res.json().catch(() => ({}))) as { error?: string; ok?: boolean }

      if (!res.ok) {
        setSubmitStatus('error')
        setErrorMessage(
          data.error || 'Something went wrong. Please try again or email info@rm-consultants.asia.',
        )
        return
      }

      setSubmitStatus('success')
      setForm(emptyForm)
      setHoneypot('')
    } catch {
      setSubmitStatus('error')
      setErrorMessage('Could not reach the server. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-sky-50 via-white to-blue-50 overflow-hidden">

      {/* Decorative blobs — give the backdrop-blur something colourful to blur through */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-[480px] h-[480px]
                      rounded-full bg-sky-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute top-1/3 -right-24 w-[360px] h-[360px]
                      rounded-full bg-blue-200/30 blur-[90px]" />
      <div className="pointer-events-none absolute bottom-1/4 left-1/3 w-[300px] h-[300px]
                      rounded-full bg-sky-100/50 blur-[80px]" />

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="relative z-10 bg-white/80 backdrop-blur-xl border-b border-[#D6E6F5]">
        <motion.div
          className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-20"
          variants={fadeUp} initial="hidden" animate="visible"
        >
          {/* Preserves pre-heading vertical rhythm (text-xs line + mb-4) without the label */}
          <div className="h-4 mb-4 shrink-0" aria-hidden />
          <h1 className="text-[clamp(1.9rem,3.8vw,2.8rem)] font-bold tracking-tight
                         text-slate-900 leading-[1.12] max-w-3xl mb-5">
            Let&apos;s discuss your next research, evaluation,
            or consulting assignment.
          </h1>
          <p className="text-base leading-relaxed text-slate-500 max-w-2xl">
            Connect with our team for research, monitoring and evaluation, public health,
            governance, climate, and development consulting opportunities.
          </p>
        </motion.div>
      </section>

      {/* ── Main content ─────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 pb-20 space-y-10">

        {/* ── Office Locations ───────────────────────────────────────────────── */}
        <motion.div
          className="bg-white/80 backdrop-blur-md rounded-2xl border border-[#D6E6F5]
                     shadow-[0_4px_16px_rgba(93,169,233,0.10),inset_0_1px_0_rgba(255,255,255,0.6)]
                     p-6 md:p-10"
          variants={fadeUp} initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          <h2 className="text-xl md:text-2xl font-semibold text-slate-900 mb-6">
            Office Locations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Dhaka */}
            <div className="p-6 rounded-xl border border-[#D6E6F5] backdrop-blur-xl
                            bg-gradient-to-br from-white/70 to-sky-50/40
                            shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              <p className="text-xs uppercase tracking-widest text-[#35B7E8] font-semibold mb-3">
                Dhaka Office
              </p>
              <p className="text-sm font-medium text-slate-900 mb-3">
                Bangladesh Headquarters
              </p>

              {/* Address with copy */}
              <div className="flex items-start justify-between gap-2 mb-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  1286/3 Begum Rokeya Sarani, Level: A-05<br />
                  Kazipara, Dhaka-1216, Bangladesh.
                </p>
                <CopyButton text="1286/3 Begum Rokeya Sarani, Level: A-05, Kazipara, Dhaka-1216, Bangladesh." />
              </div>

              {/* Contact lines */}
              <div className="space-y-2 border-t border-[#D6E6F5] pt-4">
                <ContactLine icon={Phone} href="tel:+8801842991971"
                  label="+880-1842-991971" copy="+880-1842-991971" />
                <ContactLine icon={Phone} href="tel:+8801740190053"
                  label="+880-1740-190053" copy="+880-1740-190053" />
                <ContactLine icon={Mail} href="mailto:info@rm-consultants.asia"
                  label="info@rm-consultants.asia" copy="info@rm-consultants.asia" />
              </div>
            </div>

            {/* Kenya */}
            <div className="p-6 rounded-xl border border-[#D6E6F5] backdrop-blur-xl
                            bg-gradient-to-br from-white/70 to-sky-50/40
                            shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              <p className="text-xs uppercase tracking-widest text-[#35B7E8] font-semibold mb-3">
                Kenya Office
              </p>
              <p className="text-sm font-medium text-slate-900 mb-3">
                East Africa Regional Office
              </p>
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm text-slate-700 leading-relaxed">
                  P.O. Box 201 - 00200, Nbaruk Road,<br />
                  Golf Course, Nairobi, Kenya.
                </p>
                <CopyButton text="P.O. Box 201 - 00200, Nbaruk Road, Golf Course, Nairobi, Kenya." />
              </div>
            </div>

          </div>
        </motion.div>

        {/* ── Form + Side Panel ──────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-start">

          {/* Form */}
          <motion.div
            className="bg-white/80 backdrop-blur-md rounded-2xl border border-[#D6E6F5]
                       shadow-[0_4px_16px_rgba(93,169,233,0.10),inset_0_1px_0_rgba(255,255,255,0.6)]
                       p-6 md:p-10"
            variants={fadeUp} initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <h2 className="text-xl md:text-2xl font-semibold text-slate-900 mb-2">
              Submit an Inquiry
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              Our team will respond within two business days.
            </p>

            {submitStatus === 'success' && (
              <div className="mb-6 flex items-center gap-3 px-4 py-3 rounded-xl
                              bg-emerald-50 border border-emerald-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <p className="text-sm text-emerald-700 font-medium">
                  Your inquiry has been submitted successfully. RMCL will contact you shortly.
                </p>
              </div>
            )}

            {submitStatus === 'error' && errorMessage && (
              <div className="mb-6 flex items-center gap-3 px-4 py-3 rounded-xl
                              bg-red-50 border border-red-200">
                <p className="text-sm text-red-800 font-medium">{errorMessage}</p>
              </div>
            )}

            <form id="contact-form-el" onSubmit={handleSubmit} className="relative space-y-4">
              {/* Honeypot — leave hidden; if filled, API discards without sending */}
              <div
                className="absolute h-px w-px overflow-hidden opacity-0 -m-px p-0 border-0 whitespace-nowrap"
                aria-hidden="true"
              >
                <label htmlFor="contact-gotcha">Company fax</label>
                <input
                  id="contact-gotcha"
                  name="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Full Name" required>
                  <input name="fullName" type="text" placeholder="e.g. Dr. Aisha Rahman"
                    value={form.fullName} onChange={handleChange}
                    required className={inputClass} />
                </Field>
                <Field label="Organization" required>
                  <input name="organization" type="text" placeholder="e.g. Ministry of Health"
                    value={form.organization} onChange={handleChange}
                    required className={inputClass} />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Email Address" required>
                  <input name="email" type="email" placeholder="you@organization.org"
                    value={form.email} onChange={handleChange}
                    required className={inputClass} />
                </Field>
                <Field label="Phone Number">
                  <input name="phone" type="tel" placeholder="+880 ..."
                    value={form.phone} onChange={handleChange}
                    className={inputClass} />
                </Field>
              </div>

              <Field label="Subject" required>
                <input name="subject" type="text" placeholder="Subject of your inquiry"
                  value={form.subject} onChange={handleChange}
                  required className={inputClass} />
              </Field>

              <Field label="Message" required>
                <textarea name="message" rows={3}
                  placeholder="Briefly describe your project, timeline, and objectives."
                  value={form.message} onChange={handleChange}
                  required
                  style={{ minHeight: '120px', maxHeight: '200px' }}
                  className={`${inputClass} resize-y`} />
              </Field>

            </form>

            {/* Button outside space-y stack — always visible, linked via HTML form attr */}
            <div className="mt-4">
              <button
                type="submit"
                form="contact-form-el"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center
                           gap-2.5 px-8 py-4 rounded-xl
                           bg-[#0B1F3A] hover:bg-[#1a3361]
                           text-white font-semibold text-sm tracking-wide
                           shadow-[0_4px_20px_rgba(11,31,58,0.30)]
                           hover:shadow-[0_8px_28px_rgba(11,31,58,0.40)]
                           transition-all duration-200 hover:scale-[1.01]
                           disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? 'Sending…' : 'Submit Inquiry'}
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Side panel */}
          <motion.div
            className="flex flex-col gap-5"
            variants={stagger} initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >

            {/* How we can support */}
            <motion.div variants={fadeUp}
              className="bg-white/80 backdrop-blur-md rounded-2xl border border-[#D6E6F5]
                         shadow-[0_4px_16px_rgba(93,169,233,0.10),inset_0_1px_0_rgba(255,255,255,0.6)]
                         p-6 md:p-8"
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-6">
                How we can support
              </h3>
              <ul className="space-y-3.5">
                {supportAreas.map((area) => (
                  <li key={area} className="flex items-start gap-3">
                    <CheckCircle className="h-4 w-4 text-[#35B7E8] shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 leading-relaxed">{area}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Working with RMCL */}
            <motion.div variants={fadeUp}
              className="rounded-2xl border border-[#D6E6F5] backdrop-blur-2xl p-8 md:p-10
                         bg-gradient-to-br from-white/80 via-sky-100/60 to-[#35B7E8]/15
                         shadow-[0_4px_16px_rgba(93,169,233,0.12),inset_0_1px_0_rgba(255,255,255,0.6)]"
            >
              <div className="space-y-5">
                <h3 className="text-xl font-semibold text-slate-900">Working with RMCL</h3>
                <p className="text-base leading-relaxed text-slate-700">
                  RMCL works with governments, development partners, NGOs, academic
                  institutions, and private sector organizations to deliver
                  evidence-driven research, evaluation, and consulting solutions.
                </p>
                <a href="/team"
                  className="inline-flex items-center gap-1.5 text-sm font-medium
                             text-[#2FA8D8] hover:text-[#1688B8] transition-colors duration-150">
                  Meet our consulting team
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>

          </motion.div>
        </div>

      </div>
    </div>
  )
}

// ── Sub-components ────────────────────────────────────────────────────────────

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const handle = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <button
      onClick={handle}
      title="Copy to clipboard"
      className="shrink-0 p-1.5 rounded-lg text-slate-400 hover:text-[#35B7E8]
                 hover:bg-slate-200 transition-all duration-150"
    >
      {copied
        ? <CheckIcon className="h-3.5 w-3.5 text-emerald-500" />
        : <Copy className="h-3.5 w-3.5" />}
    </button>
  )
}

function ContactLine({
  icon: Icon, href, label, copy,
}: {
  icon: React.ElementType
  href: string
  label: string
  copy: string
}) {
  const [copied, setCopied] = useState(false)

  const handle = (e: React.MouseEvent) => {
    e.preventDefault()
    navigator.clipboard.writeText(copy)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="flex items-center gap-2 group">
      <Icon className="h-3.5 w-3.5 shrink-0 text-[#35B7E8]" />
      <a href={href}
        className="text-sm text-slate-600 hover:text-[#35B7E8]
                   transition-colors duration-150 flex-1 min-w-0 truncate">
        {label}
      </a>
      <button
        onClick={handle}
        title="Copy"
        className="opacity-0 group-hover:opacity-100 p-1 rounded text-slate-400
                   hover:text-[#35B7E8] transition-all duration-150"
      >
        {copied
          ? <CheckIcon className="h-3 w-3 text-emerald-500" />
          : <Copy className="h-3 w-3" />}
      </button>
    </div>
  )
}

// ── Form helpers ──────────────────────────────────────────────────────────────

const inputClass =
  'w-full px-4 py-2.5 rounded-xl border border-[#D6E6F5] bg-white/80 backdrop-blur-sm ' +
  'text-sm text-slate-900 placeholder:text-slate-400 ' +
  'focus:outline-none focus:ring-2 focus:ring-[#5DA9E9]/20 focus:border-[#5DA9E9] ' +
  'hover:border-[#AFCDEB] transition-colors duration-150'

function Field({
  label, required, children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
        {required && <span className="text-[#35B7E8] ml-0.5">*</span>}
      </label>
      {children}
    </div>
  )
}
