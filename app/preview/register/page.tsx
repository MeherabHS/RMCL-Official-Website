import type { Metadata } from 'next'
import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteHeader from '@/components/preview/site-header'
import SiteFooter from '@/components/preview/site-footer'
import Register from '@/components/preview/register'
import { Rules } from '@/components/preview/brand'
import { wrap, SectionHead, LeadershipGrid, InsightList, ContactBand } from '@/components/preview/sections'
import { assignments, services } from '@/lib/preview-content'

export const metadata: Metadata = { title: 'F · Assignment Register' }

const NAV = [
  { label: 'Experience', href: '#register' },
  { label: 'Services', href: '#services' },
  { label: 'Publications', href: '/preview/publications' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact-title' },
]

export default function RegisterPreview() {
  return (
    <>
      <SiteHeader links={NAV} cta={{ label: 'Request capability statement', href: '/contact' }} />
      <main id="main">
        <section aria-labelledby="hero-title" className="pb-20 pt-14 md:pt-20">
          <div className={`${wrap} grid gap-12`}>
            <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <h1 id="hero-title" className="max-w-[17ch] font-rm-display text-[clamp(2.5rem,5.6vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.015em] text-rm-navy">
                Find our experience in your sector
              </h1>
              <div className="grid gap-5">
                <p className="max-w-[46ch] text-rm-lg leading-relaxed text-rm-ink">
                  Our assignments, with the client, the method and the place. Filter by sector or search for a client,
                  a method or a district.
                </p>
                <Link href="#services" className="rm-link w-fit font-semibold">Or browse by service</Link>
              </div>
            </div>
            <Rules />
            <div id="register" className="scroll-mt-24">
              <Suspense fallback={<p className="text-rm-mute">Loading the register…</p>}>
                <Register items={assignments} />
              </Suspense>
            </div>
          </div>
        </section>

        <section aria-labelledby="services" className="bg-white py-24">
          <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_2fr]`}>
            <SectionHead id="services" title="Services" lead="What we are hired to do." />
            <ul className="grid border-t border-rm-navy sm:grid-cols-2 sm:gap-x-10">
              {services.map((s) => (
                <li key={s.id} className="grid gap-1.5 border-b border-rm-line py-5">
                  <h3 className="font-rm-display text-rm-lg font-semibold text-rm-navy">{s.title}</h3>
                  <p className="text-rm-sm leading-relaxed text-rm-mute">{s.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="team" className="py-24">
          <div className={`${wrap} grid gap-12`}>
            <SectionHead id="team" title="Who leads the work" action={{ label: 'Full team', href: '/team' }} />
            <LeadershipGrid />
          </div>
        </section>

        <section aria-labelledby="insights-title" className="bg-white py-24">
          <div className={`${wrap} grid gap-12`}>
            <SectionHead id="insights-title" title="From our studies" action={{ label: 'Publications library', href: '/preview/publications' }} />
            <InsightList />
            <Link href="/preview/publications" className="inline-flex min-h-12 w-fit items-center gap-2 rounded-[4px] border border-rm-navy px-5 font-semibold text-rm-navy hover:bg-rm-navy hover:text-white">
              Open the library <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>

        <ContactBand />
      </main>
      <SiteFooter />
    </>
  )
}
