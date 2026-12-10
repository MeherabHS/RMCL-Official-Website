import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Linkedin, Mail, MapPin, Phone } from 'lucide-react'

// ── Data ─────────────────────────────────────────────────────────────────────

const services = [
  {
    label: 'Research',
    href: '/services/research',
  },
  {
    label: 'Monitoring & Evaluation',
    href: '/services/monitoring-evaluation',
  },
  {
    label: 'Public Health & Epidemiology',
    href: '/services/public-health',
  },
  {
    label: 'Agriculture & Rural Transformation',
    href: '/services/agriculture-rural-transformation',
  },
  {
    label: 'Technical Assistance & Project Management',
    href: '/services/technical-assistance-project-management',
  },
  {
    label: 'Training & Capacity Development',
    href: '/services/training-capacity-development',
  },
  {
    label: 'Data Analytics & Reporting',
    href: '/services/data-analytics-reporting',
  },
  {
    label: 'Policy Development & Strategic Advisory',
    href: '/services/policy-development-strategic-advisory',
  },
  {
    label: 'Digital Transformation & ICT Solutions',
    href: '/services/digital-transformation-ict-solutions',
  },
  {
    label: 'Baseline, Midline & Endline Assessments',
    href: '/service-lines/baseline-assessments',
  },
]

const companyLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Team', href: '/team' },
  { label: 'Services', href: '/#services' },
  { label: 'Insights', href: '/#insights' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Contact', href: '/contact' },
]

// ── Component — Server Component (no client JS required) ─────────────────────

export default function Footer() {
  return (
    <footer className="bg-[#070F1C]" aria-label="Site footer">
      <div className="border-t border-white/10">
        {/* ── Main grid ─────────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-6 py-10 md:py-12 grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-9 md:gap-9">
          {/* Column 1 — Brand: full width on phones, first column (spanning both rows) from md */}
          <div className="col-span-2 md:col-span-1 md:row-span-2 flex flex-col gap-5">
            <Link href="/" aria-label="RMCL — Home">
              <div
                className="inline-flex items-center rounded-xl bg-white/95
                              px-3 py-2 shadow-sm border border-white/10"
              >
                <Image
                  src="/assets/rmcl-logo-480.png"
                  alt="RMCL Logo"
                  width={160}
                  height={40}
                  className="h-10 w-auto object-contain"
                />
              </div>
            </Link>

            <div>
              <p className="text-[13px] font-semibold tracking-wide text-white mb-2">
                Research &amp; Management Consultants Ltd
              </p>
              <p className="text-[13px] leading-[1.72] text-white/60">
                Delivering evidence-driven consulting in research, project management, and technical assistance across Bangladesh and Kenya.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <a
              href="https://bd.linkedin.com/company/rm-consultants-asia"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RMCL on LinkedIn"
              className="inline-flex min-h-10 md:min-h-0 items-center gap-2 w-fit text-white/50
                         hover:text-white transition-colors duration-200"
            >
              <Linkedin className="h-4 w-4" />
              <span className="text-[12px] tracking-wide">LinkedIn</span>
            </a>
              <a
    href="https://www.facebook.com/RM.Consultants.Ltd/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="RMCL on Facebook"
    className="inline-flex min-h-10 md:min-h-0 items-center gap-2 w-fit text-white/50
               hover:text-white transition-colors duration-200"
  >
    <Facebook className="h-4 w-4" />
    <span className="text-[12px] tracking-wide">Facebook</span>
  </a>
            </div>
          </div>

          {/* Column 2 — Practice Areas (left column on phones) */}
          <div className="min-w-0 md:row-span-2">
            <h3
              className="text-[11px] font-medium tracking-[0.18em] uppercase
                           text-white/55 mb-5"
            >
              Practice Areas
            </h3>
            <ul className="flex flex-col md:gap-2.5">
              {services.map(({ label, href }) => (
  <li key={label}>
    <Link
      href={href}
      className="block py-2 md:py-0 text-[13px] leading-snug text-white/70
                 hover:text-white transition-colors duration-200"
    >
      {label}
    </Link>
  </li>
))}
            </ul>
          </div>

          {/* Column 3 — Company (right column on phones) */}
            <div className="min-w-0">
              <h3
                className="text-[11px] font-medium tracking-[0.18em] uppercase
                             text-white/55 mb-5"
              >
                Company
              </h3>
              <ul className="flex flex-col md:gap-2.5">
                {companyLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="block py-2 md:py-0 text-[13px] text-white/70 hover:text-white
                                 transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact: full width on phones, under Company from md */}
            <div className="col-span-2 md:col-span-1">
              <h3
                className="text-[11px] font-medium tracking-[0.18em] uppercase
                             text-white/55 mb-5"
              >
                Contact
              </h3>
              <ul className="flex flex-col gap-3">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-3.5 w-3.5 mt-[2px] shrink-0 text-white/40" />
                 <span className="text-[13px] leading-[1.6] text-white/65">
  <strong className="font-semibold text-white/75">Dhaka Office:</strong>{' '}
  1286/3 Begum Rokeya Sarani, Kazipara, Dhaka, Bangladesh
  {/* Each office on its own line on phones; one line with a separator from md */}
  <span className="mx-2 hidden text-white/35 md:inline">|</span>
  <span className="mt-2 block md:mt-0 md:inline">
    <strong className="font-semibold text-white/75">Kenya Office:</strong>{' '}
    P.O. Box 201 - 00200, Nbaruk Road, Golf Course, Nairobi, Kenya.
  </span>
</span>
                </li>

                <li className="flex items-center gap-2.5">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-white/40" />
                  <a
                    href="mailto:info@rm-consultants.asia"
                    className="inline-flex min-h-10 md:min-h-0 items-center text-[13px] text-white/70 hover:text-white
                               transition-colors duration-200"
                  >
                    info@rm-consultants.asia
                  </a>
                </li>

                <li className="flex items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-white/40" />
                  <a
                    href="tel:+8801842991971"
                    className="inline-flex min-h-10 md:min-h-0 items-center text-[13px] font-mono text-white/70 hover:text-white
                               transition-colors duration-200"
                  >
                    +880-1842-991971
                  </a>
                </li>
              </ul>
            </div>
        </div>

        {/* ── Bottom bar ────────────────────────────────────────────────── */}
        <div className="border-t border-white/10">
          <div
            className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row
                          items-center justify-between gap-3"
          >
            <p className="text-[12px] tracking-wide text-white/50">
              {`©${new Date().getFullYear()} Research & Management Consultants Ltd (RMCL). All rights reserved.`}
            </p>

            <div className="flex items-center gap-5">
              {[
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms', href: '/terms' },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="inline-flex min-h-10 sm:min-h-0 items-center text-[12px] tracking-wide text-white/50
                             hover:text-white/80 transition-colors duration-200"
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/admin/login"
                className="inline-flex min-h-10 sm:min-h-0 items-center text-[11px] tracking-wide text-white/25
                           hover:text-white/50 transition-colors duration-200"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}