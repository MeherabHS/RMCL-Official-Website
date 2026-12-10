import { ogImage } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy practices for the Research and Management Consultants Ltd (RMCL) website: what we collect, how we use it, and how to contact us.',
  alternates: {
    canonical: 'https://rm-consultants.asia/privacy',
  },
  openGraph: {
    images: [ogImage],
    title: 'Privacy Policy | RMCL',
    description:
      'Privacy practices for the Research and Management Consultants Ltd (RMCL) website: what we collect, how we use it, and how to contact us.',
    url: 'https://rm-consultants.asia/privacy',
    type: 'website',
  },
}

const LAST_UPDATED = 'May 2026'

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-sky-50 via-white to-blue-50 overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-sky-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-[360px] w-[360px] rounded-full bg-blue-200/30 blur-[90px]" />

      <header className="relative z-10 border-b border-[#D6E6F5] bg-white/80 backdrop-blur-xl">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#35B7E8]">
            Legal
          </p>
          <h1 className="mb-4 text-[clamp(1.85rem,3.5vw,2.6rem)] font-bold leading-[1.12] tracking-tight text-slate-900">
            Privacy Policy
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-500">
            How Research and Management Consultants Ltd (RMCL) handles information in connection
            with this website.
          </p>
          <p className="mt-5 text-sm font-medium text-slate-600">
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-5 py-12 pb-24 sm:px-6 lg:px-8 lg:py-14">
        <article
          className="rounded-2xl border border-[#D6E6F5] bg-white/80 p-8 shadow-[0_4px_16px_rgba(93,169,233,0.08)] backdrop-blur-md sm:p-10 lg:p-12"
          lang="en"
        >
          <p className="mb-10 border-b border-[#D6E6F5] pb-8 text-sm leading-relaxed text-slate-600">
            This page sets out general informational practices regarding the RMCL public website.
            It is not exhaustive legal advice. RMCL may update this policy from time to time; the
            &ldquo;Last updated&rdquo; date above reflects the most recent revision.
          </p>

          <div className="space-y-12">
            <section aria-labelledby="privacy-intro">
              <h2 id="privacy-intro" className="mb-4 text-lg font-semibold text-slate-900">
                Introduction
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                RMCL respects privacy and aims to describe, in plain language, what information may
                be collected when you use{' '}
                <a
                  href="https://rm-consultants.asia"
                  className="font-medium text-[#112755] underline decoration-[#35B7E8]/40 underline-offset-2 transition-colors hover:text-[#35B7E8]"
                >
                  rm-consultants.asia
                </a>{' '}
                and related site features. This policy applies to the website only, not to every
                engagement RMCL may undertake under separate contracts or field protocols.
              </p>
            </section>

            <section aria-labelledby="privacy-collect">
              <h2 id="privacy-collect" className="mb-4 text-lg font-semibold text-slate-900">
                Information We Collect
              </h2>
              <p className="mb-3 text-[15px] leading-relaxed text-slate-600">
                Depending on how you use the site, we may process categories of information such
                as:
              </p>
              <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-600">
                <li>
                  <strong className="font-medium text-slate-800">Technical data</strong> — for
                  example, browser type, device type, general geographic area derived from IP
                  address, pages viewed, and timestamps, as logged by standard web technologies.
                </li>
                <li>
                  <strong className="font-medium text-slate-800">
                    Information you choose to provide
                  </strong>{' '}
                  — such as name, organisation, email address, telephone number, and message
                  content submitted through the contact form or email links.
                </li>
              </ul>
            </section>

            <section aria-labelledby="privacy-use">
              <h2 id="privacy-use" className="mb-4 text-lg font-semibold text-slate-900">
                How We Use Information
              </h2>
              <p className="mb-3 text-[15px] leading-relaxed text-slate-600">
                We use website information for legitimate institutional purposes, including to:
              </p>
              <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-600">
                <li>Operate, secure, and improve the website and its content;</li>
                <li>Respond to enquiries and route messages to appropriate RMCL personnel;</li>
                <li>Understand aggregate patterns of site usage to improve navigation and clarity;</li>
                <li>Comply with applicable law where required.</li>
              </ul>
            </section>

            <section aria-labelledby="privacy-cookies">
              <h2 id="privacy-cookies" className="mb-4 text-lg font-semibold text-slate-900">
                Cookies and Analytics
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                The site may use cookies or similar technologies that are technically necessary for
                basic functionality, or that help us understand traffic in aggregated form (such as
                analytics tools configured by RMCL&apos;s hosting or measurement partners). You can
                control cookies through your browser settings; disabling some cookies may limit
                certain features.
              </p>
            </section>

            <section aria-labelledby="privacy-contact-form">
              <h2 id="privacy-contact-form" className="mb-4 text-lg font-semibold text-slate-900">
                Contact Form and Communications
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                Messages sent via the website contact form or to RMCL email addresses are handled by
                internal staff or authorised representatives. Content is used to assess and respond
                to your enquiry. Do not include sensitive personal data (such as national ID numbers,
                medical records, or financial account details) unless a separate secure channel has
                been expressly agreed for that purpose.
              </p>
            </section>

            <section aria-labelledby="privacy-sharing">
              <h2 id="privacy-sharing" className="mb-4 text-lg font-semibold text-slate-900">
                Data Sharing
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                RMCL does not sell personal data. We may share information with service providers
                who assist in hosting, email delivery, or analytics, subject to confidentiality and
                appropriate technical measures, or when required by law, court order, or competent
                authority. Any international transfer of data, where applicable, will be approached
                with due regard to the requirements that apply in the relevant context.
              </p>
            </section>

            <section aria-labelledby="privacy-security">
              <h2 id="privacy-security" className="mb-4 text-lg font-semibold text-slate-900">
                Data Security
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                We employ reasonable administrative and technical safeguards appropriate to a
                professional services firm. No method of transmission over the internet is completely
                secure; RMCL cannot guarantee absolute security of information submitted through the
                website.
              </p>
            </section>

            <section aria-labelledby="privacy-third-party">
              <h2 id="privacy-third-party" className="mb-4 text-lg font-semibold text-slate-900">
                Third-Party Links
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                This website may link to third-party sites (for example, partner organisations or
                publications). Those sites are governed by their own privacy statements. RMCL is not
                responsible for their practices.
              </p>
            </section>

            <section aria-labelledby="privacy-retention">
              <h2 id="privacy-retention" className="mb-4 text-lg font-semibold text-slate-900">
                Data Retention
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                Retention periods depend on the nature of the information and operational or legal
                requirements. Enquiry records may be retained long enough to manage follow-up and
                institutional records, after which they may be deleted or anonymised where
                appropriate.
              </p>
            </section>

            <section aria-labelledby="privacy-rights">
              <h2 id="privacy-rights" className="mb-4 text-lg font-semibold text-slate-900">
                User Rights
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                Depending on your location and applicable law, you may have rights to access,
                correct, or object to certain processing of personal data. If you believe RMCL holds
                personal information about you through this website and wish to exercise applicable
                rights, contact us using the details below. RMCL will respond in line with
                Bangladesh law and, where relevant, other statutes that may apply to a particular
                circumstance—not all jurisdictions&apos; regimes apply automatically to every visitor.
              </p>
            </section>

            <section aria-labelledby="privacy-updates">
              <h2 id="privacy-updates" className="mb-4 text-lg font-semibold text-slate-900">
                Updates to This Policy
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                RMCL may revise this policy to reflect changes in practice, technology, or law.
                Material updates will be reflected by an updated &ldquo;Last updated&rdquo; date and,
                where appropriate, a notice on the website.
              </p>
            </section>

            <section aria-labelledby="privacy-contact">
              <h2 id="privacy-contact" className="mb-4 text-lg font-semibold text-slate-900">
                Contact Information
              </h2>
              <p className="mb-4 text-[15px] leading-relaxed text-slate-600">
                Questions about this policy or RMCL&apos;s website privacy practices may be directed to:
              </p>
              <address className="not-italic rounded-xl border border-[#D6E6F5] bg-[#F8FAFC] p-6 text-[15px] leading-relaxed text-slate-700">
                <p className="font-semibold text-slate-900">Research and Management Consultants Ltd. (RMCL)</p>
                <p className="mt-2">Dhaka, Bangladesh</p>
                <p className="mt-3">
                  Email:{' '}
                  <a
                    href="mailto:info@rm-consultants.asia"
                    className="font-medium text-[#112755] underline decoration-[#35B7E8]/40 underline-offset-2 hover:text-[#35B7E8]"
                  >
                    info@rm-consultants.asia
                  </a>
                </p>
                <p className="mt-2">
                  Website:{' '}
                  <a
                    href="https://rm-consultants.asia"
                    className="font-medium text-[#112755] underline decoration-[#35B7E8]/40 underline-offset-2 hover:text-[#35B7E8]"
                  >
                    rm-consultants.asia
                  </a>
                </p>
              </address>
            </section>
          </div>

          <p className="mt-12 border-t border-[#D6E6F5] pt-8 text-center text-sm text-slate-500">
            <Link
              href="/terms"
              className="font-medium text-[#112755] hover:text-[#35B7E8]"
            >
              Terms of Use
            </Link>
            {' · '}
            <Link href="/contact" className="font-medium text-[#112755] hover:text-[#35B7E8]">
              Contact
            </Link>
            {' · '}
            <Link href="/" className="font-medium text-[#112755] hover:text-[#35B7E8]">
              Home
            </Link>
          </p>
        </article>
      </main>
    </div>
  )
}
