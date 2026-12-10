import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Link from './r3-link'
import { WaterFill } from './water-fill'

/** Where lost visitors most likely meant to go: the work RMCL is known for, then proof and contact. */
const POPULAR = [
  { href: '/services/research', label: 'Research' },
  { href: '/services/evaluation', label: 'Evaluation' },
  { href: '/services/monitoring-evaluation', label: 'Monitoring & evaluation' },
  { href: '/services/public-health', label: 'Public health' },
  { href: '/service-lines/baseline-assessments', label: 'Baseline to endline' },
  { href: '/case-studies', label: 'Case studies' },
]

/**
 * Shared body of the 404 and 500 pages: water-filled status digits beside the message, actions and the
 * popular pages. No hooks, so both the server not-found page and the client error boundaries use it.
 */
export function ErrorView({ code, title, body, actions }: { code: string; title: ReactNode; body: string; actions: ReactNode }) {
  return (
    // Light first block: the header reads data-hero-tone and shows its solid style
    <section data-hero-tone="light" className="r3-aurora">
      <div className="r3-wrap grid items-center gap-10 pb-20 pt-32 md:pt-40 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <WaterFill text={code} label={`Error ${code}`} />
        <div>
          <p className="r3-label text-[#0B63CE]">Error {code}</p>
          <h1 className="display mt-4 text-[clamp(2.2rem,4.2vw,3.6rem)] font-bold !leading-[1.05] text-[#071A3D]">{title}</h1>
          <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.65] text-[#5B6782]">{body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">{actions}</div>
          <nav aria-label="Popular pages" className="mt-12 border-t border-[#071A3D] pt-6">
            <p className="r3-label text-[#5B6782]">Popular pages</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {POPULAR.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="r3-link inline-flex min-h-11 items-center gap-1.5 text-[16px] font-semibold text-[#071A3D]">
                    {p.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  )
}
