import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteHeader from '@/components/preview/site-header'
import SiteFooter from '@/components/preview/site-footer'
import ResultsChain, { type ChainStage } from '@/components/preview/results-chain'
import { TextEffect } from '@/components/motion-primitives/text-effect'
import { Rules } from '@/components/preview/brand'
import { wrap, SectionHead, WorkList, ClientGrid, LeadershipGrid, InsightList, ContactBand } from '@/components/preview/sections'
import { caseStudies, services, sectors } from '@/lib/preview-content'

export const metadata: Metadata = { title: 'D · Results Chain' }

const svc = (id: string) => {
  const s = services.find((x) => x.id === id)!
  return { title: s.title, description: s.description }
}
const study = (slug: string) => {
  const c = caseStudies.find((x) => x.slug === slug)!
  return { title: c.shortTitle, summary: c.summary, meta: [c.assignmentType, c.geography], href: `/case-studies/${c.slug}` }
}

const STAGES: ChainStage[] = [
  {
    id: 'plan',
    name: 'Plan',
    question: 'Before a programme starts',
    text: 'Baselines, needs assessments and study design that give a programme its starting numbers and a way to measure change.',
    services: [svc('baseline-assessments'), svc('research')],
    example: study('csec-baseline-study-bangladesh'),
  },
  {
    id: 'deliver',
    name: 'Deliver',
    question: 'While it runs',
    text: 'Technical assistance, training and digital systems that help ministries and implementers deliver on scope, time and budget.',
    services: [svc('technical-assistance'), svc('training-capacity'), svc('digital-ict')],
    example: study('krishak-smart-card-policy-technical-assistance'),
  },
  {
    id: 'track',
    name: 'Track',
    question: 'Is it on course?',
    text: 'MEAL frameworks, third-party monitoring and data analytics that show whether a programme is reaching the people it was built for.',
    services: [svc('monitoring-evaluation'), svc('data-analytics')],
    example: study('immunization-data-systems-bangladesh'),
  },
  {
    id: 'learn',
    name: 'Learn',
    question: 'Did it work, and what next?',
    text: 'Evaluations, mapping studies and policy advice that turn field evidence into decisions for the next phase.',
    services: [svc('policy-strategic'), svc('research')],
    example: study('hiv-key-population-research-bangladesh'),
  },
]

const NAV = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Publications', href: '/preview/publications' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact-title' },
]

export default function ResultsChainPreview() {
  return (
    <>
      <SiteHeader links={NAV} cta={{ label: 'Request capability statement', href: '/contact' }} />
      <main id="main">
        {/* First screen: the offer, then the mechanism (the results chain) */}
        <section aria-labelledby="hero-title" className="pt-14 md:pt-20">
          <div className={`${wrap} grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end`}>
            <TextEffect
              as="h1"
              per="word"
              preset="fade-in-blur"
              speedReveal={1.4}
              className="max-w-[16ch] font-rm-display text-[clamp(2.6rem,6.2vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.015em] text-rm-navy"
            >
              Evidence at every stage of a public programme
            </TextEffect>
            <div className="grid gap-6 pb-1">
              <p className="max-w-[46ch] text-rm-lg leading-relaxed text-rm-ink">
                Research and Management Consultants designs baselines, supports delivery, tracks results and evaluates
                impact for ministries, UN agencies and NGOs in Bangladesh and Kenya.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-rm-navy px-5 font-semibold text-white transition-colors hover:bg-rm-ink">
                  Request capability statement <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href="#work" className="rm-link font-semibold">See selected work</Link>
              </div>
            </div>
          </div>
          <div id="services" className={`${wrap} mt-14 scroll-mt-24 md:mt-16`}>
            <ResultsChain stages={STAGES} />
          </div>
        </section>

        <section aria-labelledby="sectors-title" className="py-24">
          <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.4fr]`}>
            <div className="grid content-start gap-4">
              <h2 id="sectors-title" className="font-rm-display text-rm-4xl font-semibold leading-[1.05] text-rm-navy">Sectors we work in</h2>
              <p className="max-w-[40ch] text-rm-lg text-rm-mute">The same methods, applied where public programmes need evidence most.</p>
            </div>
            <ul className="grid border-t border-rm-navy">
              {sectors.map((s) => (
                <li key={s.href} className="border-b border-rm-line">
                  <Link href={s.href} className="group flex min-h-[76px] items-center justify-between gap-6 py-4">
                    <span className="font-rm-display text-rm-2xl font-semibold text-rm-navy transition-transform duration-200 group-hover:translate-x-1">{s.name}</span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-rm-mid transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="work" id="work-section" className="bg-white py-24">
          <div className={`${wrap} grid gap-12`}>
            <SectionHead id="work" title="Selected work" lead="Five recent assignments, described the way we report them." action={{ label: 'All case studies', href: '/case-studies' }} />
            <WorkList />
          </div>
        </section>

        <section aria-labelledby="clients-title" className="py-24">
          <div className={`${wrap} grid gap-10`}>
            <SectionHead id="clients-title" title="Clients and partners" lead="Government directorates, UN agencies, NGOs and universities." />
            <ClientGrid />
          </div>
        </section>

        <section aria-labelledby="team" className="bg-white py-24">
          <div className={`${wrap} grid gap-12`}>
            <SectionHead id="team" title="Leadership" lead="Researchers, evaluators and programme managers based in Dhaka and Nairobi." action={{ label: 'Full team', href: '/team' }} />
            <LeadershipGrid />
          </div>
        </section>

        <section aria-labelledby="insights-title" className="py-24">
          <div className={`${wrap} grid gap-12`}>
            <SectionHead id="insights-title" title="Insights" action={{ label: 'Publications library', href: '/preview/publications' }} />
            <InsightList />
          </div>
          <div className={`${wrap} mt-20`}><Rules /></div>
        </section>

        <ContactBand />
      </main>
      <SiteFooter />
    </>
  )
}
