import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteHeader from '@/components/preview/site-header'
import SiteFooter from '@/components/preview/site-footer'
import DeskClock from '@/components/preview/desk-clock'
import TopoBackground from '@/components/kokonutui/topo-background'
import { Rules } from '@/components/preview/brand'
import { wrap, SectionHead, WorkList, ClientGrid, LeadershipGrid, ContactBand } from '@/components/preview/sections'
import { offices, services } from '@/lib/preview-content'

export const metadata: Metadata = { title: 'E · Two Desks' }

const NAV = [
  { label: 'What we do', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Publications', href: '/preview/publications' },
  { label: 'People', href: '#people' },
  { label: 'Offices', href: '#desks' },
]

export default function TwoDesksPreview() {
  return (
    <>
      <SiteHeader tone="navy" links={NAV} cta={{ label: 'Talk to a desk', href: '#desks' }} />
      <main id="main">
        {/* First screen: the firm's two homes, given equal weight, over a quiet contour field */}
        <section aria-labelledby="hero-title" className="relative bg-rm-navy text-white">
          <TopoBackground
            className="!min-h-0 !items-stretch !justify-start bg-rm-navy text-rm-navy-line dark:bg-rm-navy dark:text-rm-navy-line"
            interactive={false}
            labels={false}
            speed={0.35}
            interval={0.09}
            seed={1216}
          >
            <div className={`${wrap} relative grid gap-14 pb-16 pt-16 md:pt-24`}>
              <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                <h1 id="hero-title" className="max-w-[15ch] font-rm-display text-[clamp(2.6rem,6vw,4.8rem)] font-bold leading-[0.98] tracking-[-0.015em]">
                  Research and evaluation from Dhaka and Nairobi
                </h1>
                <p className="max-w-[44ch] text-rm-lg leading-relaxed text-rm-on-navy">
                  Surveys, evaluations, policy advice and technical assistance for governments, UN agencies and NGOs in
                  Bangladesh and Kenya.
                </p>
              </div>

              <div id="desks" className="grid scroll-mt-24 border-t border-rm-navy-line md:grid-cols-2">
                {offices.map((o, i) => (
                  <article
                    key={o.id}
                    aria-labelledby={`desk-${o.id}`}
                    className={`grid content-start gap-6 py-10 ${i === 0 ? 'md:border-r md:border-rm-navy-line md:pr-12' : 'border-t border-rm-navy-line md:border-t-0 md:pl-12'}`}
                  >
                    <div className="grid gap-2">
                      <p className="text-rm-sm text-rm-on-navy">{o.country} · {o.role}</p>
                      <h2 id={`desk-${o.id}`} className="font-rm-display text-[clamp(3.2rem,8vw,6.2rem)] font-bold leading-[0.9] tracking-[-0.02em] text-white">
                        {o.city}
                      </h2>
                    </div>
                    <DeskClock tz={o.tz} utc={o.utc} />
                    <div className="flex items-center gap-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-rm-navy-line">
                        <Image src={o.lead.image} alt="" fill sizes="64px" className="object-cover object-top" />
                      </div>
                      <div>
                        <p className="font-rm-display text-rm-lg font-semibold">{o.lead.name}</p>
                        <p className="text-rm-sm text-rm-on-navy">{o.lead.role}</p>
                      </div>
                    </div>
                    <p className="max-w-[36ch] text-rm-sm leading-relaxed text-rm-on-navy">{o.address}</p>
                    <Link href="/contact" className="inline-flex min-h-12 w-fit items-center gap-2 rounded-[4px] bg-rm-sky px-5 font-semibold text-rm-deep transition-colors hover:bg-white">
                      Contact the {o.city} desk <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </TopoBackground>
        </section>

        <section aria-labelledby="services" className="py-24">
          <div className={`${wrap} grid gap-12`}>
            <SectionHead id="services" title="What we do" lead="Eight service lines, from field surveys to policy advice." />
            <ol className="grid gap-x-16 border-t border-rm-navy md:grid-cols-2">
              {services.map((s, i) => (
                <li key={s.id} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-rm-line py-6">
                  <span className="tnum pt-1 font-rm-display text-rm-lg font-semibold text-rm-mid">{String(i + 1).padStart(2, '0')}</span>
                  <div className="grid gap-1.5">
                    <h3 className="font-rm-display text-rm-xl font-semibold leading-tight text-rm-navy">{s.title}</h3>
                    <p className="text-rm-sm leading-relaxed text-rm-mute">{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="work" className="bg-white py-24">
          <div className={`${wrap} grid gap-12`}>
            <SectionHead id="work" title="Recent work" lead="Case studies from Bangladesh. Kenya assignments will appear here as they are published." action={{ label: 'All case studies', href: '/case-studies' }} />
            <WorkList limit={3} />
          </div>
        </section>

        <section aria-labelledby="people" className="bg-rm-deep py-24 text-white">
          <div className={`${wrap} grid gap-12`}>
            <div className="grid gap-3">
              <h2 id="people" className="font-rm-display text-rm-4xl font-semibold leading-[1.05]">People</h2>
              <p className="max-w-[56ch] text-rm-lg text-rm-on-navy">The people who lead RMCL&rsquo;s work in Dhaka and Nairobi.</p>
            </div>
            <LeadershipGrid dark />
          </div>
        </section>

        <section aria-labelledby="clients-title" className="py-24">
          <div className={`${wrap} grid gap-10`}>
            <SectionHead id="clients-title" title="Clients and partners" />
            <ClientGrid />
          </div>
          <div className={`${wrap} mt-20`}><Rules /></div>
        </section>

        <ContactBand title="Which desk should we route your enquiry to?" />
      </main>
      <SiteFooter />
    </>
  )
}
