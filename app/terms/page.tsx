import { ogImage } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description:
    'Terms governing use of the Research and Management Consultants Ltd (RMCL) website.',

  alternates: {
    canonical: 'https://rm-consultants.asia/terms',
  },

  openGraph: {
    images: [ogImage],
    title: 'Terms of Use | RMCL',
    description:
      'Terms governing use of the Research and Management Consultants Ltd (RMCL) website.',
    url: 'https://rm-consultants.asia/terms',
    type: 'website',
  },
}

const LAST_UPDATED = 'May 2026'

export default function TermsPage() {
  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-sky-50 via-white to-blue-50 overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-sky-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-0 h-[320px] w-[320px] rounded-full bg-sky-100/45 blur-[85px]" />

      <header className="relative z-10 border-b border-[#D6E6F5] bg-white/80 backdrop-blur-xl">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#35B7E8]">
            Legal
          </p>
          <h1 className="mb-4 text-[clamp(1.85rem,3.5vw,2.6rem)] font-bold leading-[1.12] tracking-tight text-slate-900">
            Terms of Use
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-500">
            Conditions for accessing and using the Research and Management Consultants Ltd (RMCL)
            website.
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
            These terms are general informational terms for visitors to the RMCL website. They do
            not replace a written contract for consulting, research, or other professional services.
            RMCL may update these terms from time to time; the &ldquo;Last updated&rdquo; date
            indicates the latest revision.
          </p>

          <div className="space-y-12">
            <section aria-labelledby="terms-acceptance">
              <h2 id="terms-acceptance" className="mb-4 text-lg font-semibold text-slate-900">
                Acceptance of Terms
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                By accessing or using this website, you agree to these Terms of Use. If you do not
                agree, please discontinue use of the site.
              </p>
            </section>

            <section aria-labelledby="terms-about">
              <h2 id="terms-about" className="mb-4 text-lg font-semibold text-slate-900">
                About RMCL
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                Research and Management Consultants Ltd. (RMCL) is a professional services firm
                undertaking consulting, research, monitoring and evaluation, and related technical
                assistance across sectors including public health, agriculture, climate, ICT, and
                wider development programming. Descriptions on this website summarise our
                capabilities and are not an offer to deliver any specific scope of work unless
                confirmed in a separate written agreement.
              </p>
            </section>

            <section aria-labelledby="terms-use">
              <h2 id="terms-use" className="mb-4 text-lg font-semibold text-slate-900">
                Use of Website
              </h2>
              <p className="mb-3 text-[15px] leading-relaxed text-slate-600">
                You agree to use the website only for lawful purposes and in a manner that does not
                infringe the rights of others or restrict their use of the site. Without limitation,
                you must not:
              </p>
              <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-600">
                <li>Attempt unauthorised access to systems, accounts, or data connected to the site;</li>
                <li>
                  Introduce malicious code, overload infrastructure, or interfere with site
                  security or availability;
                </li>
                <li>
                  Misrepresent affiliation with RMCL or use the site to distribute unsolicited bulk
                  communications without consent.
                </li>
              </ul>
            </section>

            <section aria-labelledby="terms-ip">
              <h2 id="terms-ip" className="mb-4 text-lg font-semibold text-slate-900">
                Intellectual Property
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                Text, graphics, logos, layout, and other content on this website are owned by RMCL
                or used with permission, unless otherwise stated. You may view and print reasonable
                excerpts for non-commercial reference, provided attribution is preserved and content
                is not modified in a misleading way. Any other reproduction, distribution, or
                commercial use requires prior written consent from RMCL.
              </p>
            </section>

            <section aria-labelledby="terms-disclaimer">
              <h2 id="terms-disclaimer" className="mb-4 text-lg font-semibold text-slate-900">
                Research and Consulting Content Disclaimer
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                Insights, case snapshots, and descriptive material published on this website are
                intended for general institutional information. They do not constitute professional
                advice tailored to your situation. Methodological choices, regulatory environments,
                and programme contexts vary; any decision should rely on project-specific analysis
                and, where appropriate, independent professional counsel.
              </p>
            </section>

            <section aria-labelledby="terms-third-party">
              <h2 id="terms-third-party" className="mb-4 text-lg font-semibold text-slate-900">
                Third-Party Links
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                Links to external websites are provided for convenience. RMCL does not endorse and is
                not responsible for the content, accuracy, or practices of third-party sites.
              </p>
            </section>

            <section aria-labelledby="terms-liability">
              <h2 id="terms-liability" className="mb-4 text-lg font-semibold text-slate-900">
                Limitation of Liability
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                To the fullest extent permitted by applicable law, RMCL and its directors,
                officers, staff, and affiliates shall not be liable for any indirect, incidental,
                consequential, or special loss arising from use of or inability to use this website
                or reliance on its content. The website is provided on an &ldquo;as is&rdquo; and
                &ldquo;as available&rdquo; basis; RMCL does not warrant uninterrupted or error-free
                operation.
              </p>
            </section>

            <section aria-labelledby="terms-no-client">
              <h2 id="terms-no-client" className="mb-4 text-lg font-semibold text-slate-900">
                No Client Relationship Created
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                Use of this website, submission of a contact form, or exchange of introductory
                correspondence does not, by itself, create a client, fiduciary, or contractual
                relationship with RMCL. A binding engagement arises only when both parties agree in
                writing (or as otherwise expressly stated in a signed instrument or purchase order
                process).
              </p>
            </section>

            <section aria-labelledby="terms-privacy">
              <h2 id="terms-privacy" className="mb-4 text-lg font-semibold text-slate-900">
                Privacy
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                Information collected through the website is described in the RMCL{' '}
                <Link
                  href="/privacy"
                  className="font-medium text-[#112755] underline decoration-[#35B7E8]/40 underline-offset-2 hover:text-[#35B7E8]"
                >
                  Privacy Policy
                </Link>
                . By using the site, you acknowledge that you have reviewed that policy where
                relevant to your use.
              </p>
            </section>

            <section aria-labelledby="terms-changes">
              <h2 id="terms-changes" className="mb-4 text-lg font-semibold text-slate-900">
                Changes to Terms
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                RMCL may amend these terms to reflect operational, legal, or regulatory changes.
                Continued use of the website after updates constitutes acceptance of the revised
                terms, subject to applicable law.
              </p>
            </section>

            <section aria-labelledby="terms-law">
              <h2 id="terms-law" className="mb-4 text-lg font-semibold text-slate-900">
                Governing Law
              </h2>
              <p className="text-[15px] leading-relaxed text-slate-600">
                These Terms of Use are governed by the laws of{' '}
                <strong className="font-medium text-slate-800">Bangladesh</strong>, without regard
                to conflict-of-law rules that would require application of another jurisdiction&apos;s
                law, except where mandatory rules otherwise apply.
              </p>
            </section>

            <section aria-labelledby="terms-contact">
              <h2 id="terms-contact" className="mb-4 text-lg font-semibold text-slate-900">
                Contact Information
              </h2>
              <p className="mb-4 text-[15px] leading-relaxed text-slate-600">
                For questions regarding these terms, contact:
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
              href="/privacy"
              className="font-medium text-[#112755] hover:text-[#35B7E8]"
            >
              Privacy Policy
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
