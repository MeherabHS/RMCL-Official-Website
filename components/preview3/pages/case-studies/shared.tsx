import type { ReactNode } from 'react'
import { getAllCaseStudies, getCaseStudyBySlug } from '@/lib/case-studies-data'
import { isPlaceholderImage } from '@/components/preview3/photos'
import type { InsightItem } from '@/components/preview3/pages/insights/content'
import { STUDY_FACTS } from '@/components/preview3/pages/insights/study-facts'
import { tone, type Tone } from '@/components/preview3/ui'
import { P } from '@/components/preview3/photos'

/**
 * Real report covers, only for the assignment the report belongs to. Every other case study gets a
 * typeset cover (components/preview3/report-cover.tsx) until RMCL supplies its report cover.
 */
export const CASE_COVER: Record<string, string | undefined> = {
  'krishak-smart-card-policy-technical-assistance': P.fieldwork.src,
}

/** First segment of a sector line, e.g. "Public Health, HIV & …" → "Public Health". */
export const sectorShort = (sector: string) => sector.split(',')[0].trim()

/**
 * One report section: heading on the left (pinned on large screens), content on the right.
 * Each section carries exactly one h2.
 */
export function ReportSection({
  id,
  index,
  title,
  t = 'white',
  children,
}: {
  id: string
  index: string
  title: ReactNode
  t?: Tone
  children: ReactNode
}) {
  const c = tone(t)
  return (
    <section aria-labelledby={id} className={`${c.bg} ${c.text} py-12 md:py-16`}>
      <div className="r3-wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div>
          <div className="lg:sticky lg:top-28">
            <p className={`r3-label mb-5 tabular-nums ${c.label}`}>{index}</p>
            <h2 id={id} className="display text-[clamp(2.1rem,4.2vw,3.8rem)] font-bold">
              {title}
            </h2>
          </div>
        </div>
        <div>{children}</div>
      </div>
    </section>
  )
}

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
        'RMCL developed the National Krishok Smart Card (Krishak Card) Policy and operational framework for Bangladesh’s Ministry of Agriculture.',
    },
  },
}

/** A case study with its round 3 wording applied (titles and metadata only; everything else is the shared data). */
export const r3CaseStudy = (slug: string) => {
  const s = getCaseStudyBySlug(slug)
  return s && { ...s, ...R3_WORDING[slug] }
}

/** Every case study, with round 3 wording, for listings (index page, homepage "Work", prev/next links). */
export const r3CaseStudies = () => getAllCaseStudies().map((s) => ({ ...s, ...R3_WORDING[s.slug] }))

/** One piece of RMCL's work: a case study (/case-studies) or a CMS report post (/insights). */
export type WorkItem = { href: string; title: string; kind: string; type: string; where?: string; cover?: string | null }

/**
 * Case studies and report posts as one list ("Our work"), alternating so both kinds show early. Report
 * titles read "Sector: Title" on the live site; a one- or two-word prefix becomes the kind label.
 */
export function workItems(reports: InsightItem[]): WorkItem[] {
  const cases: WorkItem[] = r3CaseStudies().map((c) => ({
    href: `/case-studies/${c.slug}`,
    title: c.shortTitle,
    kind: sectorShort(c.sector),
    type: c.assignmentType,
    where: c.geography,
    cover: CASE_COVER[c.slug],
  }))
  const posts: WorkItem[] = reports.map((it) => {
    const m = it.title.match(/^(\S+(?: \S+)?):\s+(.+)$/)
    const facts = STUDY_FACTS[it.slug]
    return {
      href: `/insights/${it.slug}`,
      title: m ? m[2] : it.title,
      kind: m ? m[1] : it.category,
      type: facts?.type ?? it.category,
      where: facts?.coverage,
      cover: isPlaceholderImage(it.image) ? null : it.image,
    }
  })
  const out: WorkItem[] = []
  for (let i = 0; i < Math.max(cases.length, posts.length); i++) {
    if (cases[i]) out.push(cases[i])
    if (posts[i]) out.push(posts[i])
  }
  return out
}
