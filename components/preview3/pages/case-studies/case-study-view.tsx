import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from '@/components/preview3/r3-link'
import { Accent, CheckList, CloseCta, NumberedRows } from '@/components/preview3/ui'
import { Stripes } from '@/components/preview3/sections'
import ReportCover from '@/components/preview3/report-cover'
import { ReportSection } from './shared'

export type CaseStudyViewProps = {
  /** "Case study" or "Report": the eyebrow above the title */
  label: string
  /** Sector shown beside the label and on a typeset cover */
  kind: string
  shortTitle: string
  title: string
  summary: string
  facts: { label: string; value: string }[]
  cover?: string | null
  sections: { challenge: string[]; role: string[]; method: string[]; activities: string[]; outputs: string[]; value: string[] }
  /** Section 04's title: "Key activities" for case studies, "What the study examined" for reports */
  activitiesTitle?: ReactNode
  relatedServices: { title: string; href: string }[]
  prev: { href: string; title: string }
  next: { href: string; title: string }
  /** "case study" or "report", for the previous/next labels */
  noun: string
}

const rows = (items: readonly string[]) => items.map((title) => ({ title }))

/**
 * One case-study layout (round 1 publications structure) for the case studies and the CMS reports: a light
 * header with title, summary, a facts strip and the report cover, six numbered sections, related services,
 * previous/next, and the closing call to action. Data in, markup out.
 */
export function CaseStudyView(p: CaseStudyViewProps) {
  return (
    <>
      {/* Header: title, summary and study profile beside the cover */}
      <header data-hero-tone="light" className="r3-aurora pb-14 pt-28 md:pt-32">
        <div className="r3-wrap grid gap-12 md:grid-cols-[1fr_minmax(0,300px)] md:gap-16">
          <div className="grid content-start gap-6">
            <Link href="/case-studies" className="r3-link inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold text-[#1F6FA6]">
              <ArrowLeft className="h-4 w-4" aria-hidden /> All our work
            </Link>
            <p className="text-[15px] font-medium text-[#2B78B8]">
              {p.label} · {p.kind}
            </p>
            <h1 className="display max-w-[22ch] text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold !leading-[1.02] text-[#112755]">{p.shortTitle}</h1>
            <p className="max-w-[60ch] text-[1.2rem] leading-[1.65] text-[#0B1A3A]">
              <span className="font-semibold">{p.title}.</span> {p.summary}
            </p>
            <dl className="grid grid-cols-2 border-y border-[#D9E1EE] text-[15px] lg:grid-cols-4">
              {p.facts.map((f) => (
                <div key={f.label} className="grid content-start gap-1 py-4 pr-4">
                  <dt className="text-[#4D5B75]">{f.label}</dt>
                  <dd className="font-semibold text-[#0B1A3A]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ReportCover title={p.shortTitle} kind={p.kind} cover={p.cover} priority className="w-full max-w-[300px] justify-self-start md:justify-self-end" />
        </div>
      </header>

      <ReportSection id="cs-challenge" index="01" title={<>The <Accent>challenge</Accent></>}>
        <NumberedRows items={rows(p.sections.challenge)} />
      </ReportSection>
      <ReportSection id="cs-role" index="02" t="paper" title={<>RMCL&apos;s <Accent t="paper">role</Accent></>}>
        <CheckList items={p.sections.role} t="paper" cols={1} />
      </ReportSection>
      <ReportSection id="cs-method" index="03" title={<>Methodology &amp; research <Accent>approach</Accent></>}>
        <NumberedRows items={rows(p.sections.method)} />
      </ReportSection>
      <ReportSection id="cs-activities" index="04" title={p.activitiesTitle ?? <>Key <Accent>activities</Accent></>}>
        <CheckList items={p.sections.activities} cols={1} />
      </ReportSection>
      <ReportSection id="cs-outputs" index="05" t="navy" title={<>Outputs &amp; <Accent t="navy">deliverables</Accent></>}>
        <NumberedRows items={rows(p.sections.outputs)} t="navy" />
      </ReportSection>
      <ReportSection id="cs-value" index="06" t="paper" title={<>Value <Accent t="paper">delivered</Accent></>}>
        <CheckList items={p.sections.value} t="paper" cols={1} />
      </ReportSection>

      <div className="r3-aurora pt-4">
        <div className="r3-wrap">
          <Stripes />
        </div>
      </div>

      {/* Related services and previous / next */}
      <section aria-labelledby="cs-related" className="r3-aurora py-12 md:py-16">
        <div className="r3-wrap grid gap-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="r3-label mb-5 text-[#0B63CE]">07</p>
            <h2 id="cs-related" className="display text-[clamp(2.1rem,4.2vw,3.8rem)] font-bold text-[#071A3D]">
              Related RMCL <Accent>services</Accent>
            </h2>
          </div>
          <ul className="border-t border-[#071A3D]">
            {p.relatedServices.map((s) => (
              <li key={s.href} className="border-b border-[#DBE3EF]">
                <Link href={s.href} className="group flex min-h-11 items-center justify-between gap-6 py-6">
                  <span className="display text-[clamp(1.35rem,2.2vw,2rem)] font-semibold !leading-[1.12] text-[#071A3D] transition-colors group-hover:text-[#0F6FE0]">
                    {s.title}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#071A3D]/15 text-[#071A3D] transition-[transform,background-color,border-color,color] duration-300 group-hover:-rotate-45 group-hover:border-[#1E90FF] group-hover:bg-[#1E90FF] group-hover:text-white">
                    <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label={`More ${p.noun}s`} className="r3-wrap mt-20 grid gap-4 md:grid-cols-2">
          {[
            { c: p.prev, dir: `Previous ${p.noun}`, Icon: ArrowLeft },
            { c: p.next, dir: `Next ${p.noun}`, Icon: ArrowRight },
          ].map(({ c, dir, Icon }, i) => (
            <Link key={dir} href={c.href} className={`r3-lift flex flex-col gap-4 r3-glass rounded-[20px] p-7 md:p-9 ${i === 1 ? 'md:items-end md:text-right' : ''}`}>
              <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0B63CE]">
                {i === 0 && <Icon className="h-4 w-4" aria-hidden />}
                {dir}
                {i === 1 && <Icon className="h-4 w-4" aria-hidden />}
              </span>
              <span className="display text-[clamp(1.5rem,2.4vw,2.2rem)] font-semibold !leading-[1.08] text-[#071A3D]">{c.title}</span>
            </Link>
          ))}
        </nav>
      </section>

      <CloseCta
        title={
          <>
            Need a rigorous research or <Accent t="blue">evaluation</Accent> partner?
          </>
        }
        body="RMCL combines research design, field implementation, quality assurance, data management, analysis, and reporting for complex development and institutional assignments."
        action="Contact RMCL"
      />
    </>
  )
}
