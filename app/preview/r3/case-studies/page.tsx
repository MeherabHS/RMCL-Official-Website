import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import { FaqSection } from '@/components/preview3/faq'
import { CASE_STUDY_FAQS } from '@/components/preview3/pages/services/faqs'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/preview3/r3-link'
import { r3CaseStudies } from '@/components/preview3/pages/case-studies/shared'
import { CloseCta } from '@/components/preview3/ui'
import { Stripes } from '@/components/preview3/sections'
import ReportCover from '@/components/preview3/report-cover'
import { CASE_COVER, sectorShort } from '@/components/preview3/pages/case-studies/shared'

export const metadata: Metadata = r3Meta(
  '/case-studies',
  // Search wording ("case studies"), not the nav label
  'Research & Evaluation Case Studies',
  'RMCL case studies in research, monitoring and evaluation, public health, surveys, policy advisory and data systems across Bangladesh.',
)

/** Featured first: the assignment with RMCL's own report cover. */
const FEATURED = 'krishak-smart-card-policy-technical-assistance'

/**
 * Our work in the round 1 publications structure (/preview/publications): a title band with the
 * logo's three stripes, one featured assignment (cover + study profile), then every other
 * assignment as a cover grid.
 */
export default function CaseStudiesIndexR3() {
  const studies = r3CaseStudies()
  const featured = studies.find((c) => c.slug === FEATURED) ?? studies[0]
  const rest = studies.filter((c) => c.slug !== featured.slug)

  return (
    // data-hero-tone="light": the header shows its solid style over this white title band
    <div data-hero-tone="light" className="r3-aurora">
      <section aria-labelledby="work-title" className="pb-4 pt-28 md:pt-32">
        <div className="r3-wrap grid gap-5">
          <h1 id="work-title" className="display text-[clamp(2.6rem,6vw,4.8rem)] font-bold text-[#112755]">
            Our work
          </h1>
          <p className="max-w-[56ch] text-[clamp(1.05rem,1.3vw,1.2rem)] leading-[1.6] text-[#4D5B75]">
            Selected assignments for ministries, development partners and NGOs: the challenge, our role, the methods and
            what was delivered.
          </p>
          <Stripes className="mt-4" />
        </div>
      </section>

      {/* Featured assignment: its cover and study profile */}
      <section aria-labelledby="featured-title" className="py-14">
        <div className="r3-wrap grid gap-12 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16">
          <ReportCover title={featured.shortTitle} kind="Case study" cover={CASE_COVER[featured.slug]} priority className="w-full max-w-[340px]" />
          <div className="grid content-start gap-6">
            <p className="text-[15px] font-medium text-[#2B78B8]">
              Case study · {sectorShort(featured.sector)}
            </p>
            <h2 id="featured-title" className="display max-w-[24ch] text-[clamp(2rem,3.6vw,3rem)] font-semibold !leading-[1.08] text-[#112755]">
              {featured.title}
            </h2>
            <p className="max-w-[62ch] text-[1.15rem] leading-[1.7] text-[#0B1A3A]">{featured.summary}</p>
            <dl className="grid grid-cols-2 border-y border-[#D9E1EE] text-[15px] md:grid-cols-4">
              {(
                [
                  ['Client', featured.clientType],
                  ['Assignment', featured.assignmentType],
                  ['Coverage', featured.geography],
                  ['Sector', sectorShort(featured.sector)],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="grid content-start gap-1 border-[#D9E1EE] py-4 pr-4 md:border-r md:last:border-r-0 md:[&:not(:first-child)]:pl-4">
                  <dt className="text-[#4D5B75]">{k}</dt>
                  <dd className="font-semibold text-[#0B1A3A]">{v}</dd>
                </div>
              ))}
            </dl>
            <Link
              href={`/case-studies/${featured.slug}`}
              className="inline-flex min-h-12 w-fit items-center gap-2 rounded-[4px] bg-[#112755] px-5 font-semibold text-white transition-colors hover:bg-[#0B1A3A]"
            >
              Open the case study <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="all-title" className="py-16">
        <div className="r3-wrap grid gap-10">
          <h2 id="all-title" className="display text-[clamp(1.8rem,3vw,2.4rem)] font-semibold text-[#112755]">
            More assignments
          </h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
            {rest.map((c) => (
              <li key={c.slug}>
                <Link href={`/case-studies/${c.slug}`} className="r3-glass r3-lift group grid h-full grid-cols-1 content-start gap-4 rounded-[20px] p-3 pb-5">
                  <ReportCover
                    title={c.shortTitle}
                    kind={sectorShort(c.sector)}
                    cover={CASE_COVER[c.slug]}
                    sizes="(min-width: 1024px) 280px, 45vw"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  <div className="grid gap-1 px-2">
                    <span className="text-[15px] text-[#4D5B75]">{c.assignmentType}</span>
                    <span lang="en" className="display hyphens-auto break-words text-[1.1rem] font-semibold !leading-snug text-[#112755] group-hover:underline group-hover:underline-offset-4 sm:text-[1.2rem]">
                      {c.shortTitle}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection faqs={CASE_STUDY_FAQS} id="cases-faq" />

      <CloseCta title="Need a rigorous research or evaluation partner?" body="Tell us about the assignment and the decisions it has to inform." action="Contact RMCL" />
    </div>
  )
}
