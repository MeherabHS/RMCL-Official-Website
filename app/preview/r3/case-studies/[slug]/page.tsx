import type { Metadata } from 'next'
import { JsonLd, ORG_ID, breadcrumbJsonLd } from '@/lib/jsonld'
import { ogImage, siteUrl } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import Link from '@/components/preview3/r3-link'
import { getAllCaseStudies, getAllCaseStudySlugs, getCaseStudyBySlug } from '@/lib/case-studies-data'
import { Accent, CheckList, CloseCta, NumberedRows } from '@/components/preview3/ui'
import { Stripes } from '@/components/preview3/sections'
import ReportCover from '@/components/preview3/report-cover'
import { CASE_COVER, ReportSection, sectorShort } from '@/components/preview3/pages/case-studies/shared'

type Props = { params: Promise<{ slug: string }> }

/**
 * Round 3 search wording over the shared case-study data (the live pages keep theirs). The Krishok
 * Smart Card is the name the government and press use; "Krishak" stays as the alternative spelling.
 * URLs are unchanged so each page keeps its search history.
 */
const R3_WORDING: Record<string, { shortTitle: string; title: string; metadata: { title: string; description: string } }> = {
  'krishak-smart-card-policy-technical-assistance': {
    shortTitle: 'Krishok Smart Card: Policy & Technical Assistance',
    title: 'Policy, Regulatory and Technical Assistance for the Krishok Smart Card (Krishak Smart Card)',
    metadata: {
      title: 'Krishok Smart Card Policy & Technical Assistance',
      description:
        'RMCL designed the policy, regulatory and operational framework for Bangladesh’s Krishok Smart Card (Krishak Card) for farmers.',
    },
  },
}

const getStudy = (slug: string) => {
  const s = getCaseStudyBySlug(slug)
  return s && { ...s, ...R3_WORDING[slug] }
}

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = getStudy(slug)
  if (!study) return { title: 'Case Study' }
  // Canonical and share card point at the production path: these pages replace the live ones at the same URLs
  const url = `${siteUrl}/case-studies/${slug}`
  return {
    title: study.metadata.title,
    description: study.metadata.description,
    alternates: { canonical: url },
    openGraph: { title: study.metadata.title, description: study.metadata.description, url, type: 'article', images: [ogImage] },
  }
}

const rows = (items: readonly string[]) => items.map((title) => ({ title }))

export default async function CaseStudyR3({ params }: Props) {
  const { slug } = await params
  const study = getStudy(slug)
  if (!study) notFound()

  const all = getAllCaseStudies()
  const at = all.findIndex((c) => c.slug === slug)
  const prev = all[(at - 1 + all.length) % all.length]
  const next = all[(at + 1) % all.length]

  const facts = [
    { label: 'Sector', value: study.sector },
    { label: 'Where', value: study.geography },
    { label: 'Assignment type', value: study.assignmentType },
    { label: 'Client', value: study.clientType },
  ]

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: study.title,
            description: study.metadata.description,
            url: `${siteUrl}/case-studies/${slug}`,
            author: { '@id': ORG_ID },
            publisher: { '@id': ORG_ID },
            about: study.sector,
          },
          breadcrumbJsonLd([
            ['Case studies', '/case-studies'],
            [study.shortTitle, `/case-studies/${slug}`],
          ]),
        ]}
      />
      {/* Case header (round 1 publications structure): title, summary and study profile beside the cover */}
      <header data-hero-tone="light" className="r3-aurora pb-14 pt-28 md:pt-32">
        <div className="r3-wrap grid gap-12 md:grid-cols-[1fr_minmax(0,300px)] md:gap-16">
          <div className="grid content-start gap-6">
            <Link href="/case-studies" className="r3-link inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold text-[#1F6FA6]">
              <ArrowLeft className="h-4 w-4" aria-hidden /> All case studies
            </Link>
            <p className="text-[15px] font-medium text-[#2B78B8]">Case study · {sectorShort(study.sector)}</p>
            <h1 className="display max-w-[22ch] text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold !leading-[1.02] text-[#112755]">{study.shortTitle}</h1>
            <p className="max-w-[60ch] text-[1.2rem] leading-[1.65] text-[#0B1A3A]">
              <span className="font-semibold">{study.title}.</span> {study.summary}
            </p>
            <dl className="grid grid-cols-2 border-y border-[#D9E1EE] text-[15px] lg:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="grid content-start gap-1 py-4 pr-4">
                  <dt className="text-[#4D5B75]">{f.label}</dt>
                  <dd className="font-semibold text-[#0B1A3A]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ReportCover
            title={study.shortTitle}
            kind={sectorShort(study.sector)}
            cover={CASE_COVER[slug]}
            priority
            className="w-full max-w-[300px] justify-self-start md:justify-self-end"
          />
        </div>
      </header>


      <ReportSection id="cs-challenge" index="01" title={<>The <Accent>challenge</Accent></>}>
        <NumberedRows items={rows(study.challenge)} />
      </ReportSection>

      <ReportSection id="cs-role" index="02" t="paper" title={<>RMCL&apos;s <Accent t="paper">role</Accent></>}>
        <CheckList items={[...study.rmclRole]} t="paper" cols={1} />
      </ReportSection>

      <ReportSection id="cs-method" index="03" title={<>Methodology &amp; research <Accent>approach</Accent></>}>
        <NumberedRows items={rows(study.methodology)} />
      </ReportSection>

      <ReportSection id="cs-activities" index="04" title={<>Key <Accent>activities</Accent></>}>
        <CheckList items={[...study.keyActivities]} cols={1} />
      </ReportSection>

      <ReportSection id="cs-outputs" index="05" t="navy" title={<>Outputs &amp; <Accent t="navy">deliverables</Accent></>}>
        <NumberedRows items={rows(study.outputs)} t="navy" />
      </ReportSection>

      <ReportSection id="cs-value" index="06" t="paper" title={<>Value <Accent t="paper">delivered</Accent></>}>
        <CheckList items={[...study.valueDelivered]} t="paper" cols={1} />
      </ReportSection>

      <div className="r3-aurora pt-4">
        <div className="r3-wrap">
          <Stripes />
        </div>
      </div>

      {/* Related services and next case */}
      <section aria-labelledby="cs-related" className="r3-aurora py-12 md:py-16">
        <div className="r3-wrap grid gap-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="r3-label mb-5 text-[#0B63CE]">07</p>
            <h2 id="cs-related" className="display text-[clamp(2.1rem,4.2vw,3.8rem)] font-bold text-[#071A3D]">
              Related RMCL <Accent>services</Accent>
            </h2>
          </div>
          <ul className="border-t border-[#071A3D]">
            {study.relatedServices.map((s) => (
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

        <nav aria-label="More case studies" className="r3-wrap mt-20 grid gap-4 md:grid-cols-2">
          {[
            { c: prev, dir: 'Previous case study', Icon: ArrowLeft },
            { c: next, dir: 'Next case study', Icon: ArrowRight },
          ].map(({ c, dir, Icon }, i) => (
            <Link
              key={dir}
              href={`/case-studies/${c.slug}`}
              className={`r3-lift flex flex-col gap-4 r3-glass rounded-[20px] p-7 md:p-9 ${i === 1 ? 'md:items-end md:text-right' : ''}`}
            >
              <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0B63CE]">
                {i === 0 && <Icon className="h-4 w-4" aria-hidden />}
                {dir}
                {i === 1 && <Icon className="h-4 w-4" aria-hidden />}
              </span>
              <span className="display text-[clamp(1.5rem,2.4vw,2.2rem)] font-semibold !leading-[1.08] text-[#071A3D]">{c.shortTitle}</span>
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
