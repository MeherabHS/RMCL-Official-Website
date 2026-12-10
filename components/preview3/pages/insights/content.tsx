/**
 * Round 3 insights helpers: one list model for CMS and static insights, the CMS markdown
 * renderer (same rules as components/ui/cms-insight-detail-page.tsx, rendered as React text,
 * never as raw HTML) and the related-services mapping the live page uses.
 */
import type { ReactNode } from 'react'
import Link from '@/components/preview3/r3-link'
import { safeHref } from '@/lib/insight-format'
import { insightsData } from '@/lib/insights-data'
import type { InsightPostData } from '@/lib/cms-data'

export type InsightItem = {
  slug: string
  category: string
  title: string
  summary: string
  image?: string | null
  date?: Date | null
}

export function staticInsightItems(): InsightItem[] {
  return Object.entries(insightsData).map(([slug, v]) => ({ slug, category: v.category, title: v.title, summary: v.summary }))
}

export function cmsInsightItems(posts: InsightPostData[]): InsightItem[] {
  return posts.map((p) => ({ slug: p.slug, category: 'Research Insight', title: p.title, summary: p.summary, image: p.image, date: p.createdAt }))
}

/** null = CMS not set up (use static), array = CMS is the source (may be empty). */
export function insightItems(posts: InsightPostData[] | null): InsightItem[] {
  return posts === null ? staticInsightItems() : cmsInsightItems(posts)
}

export function formatDate(d?: Date | string | null) {
  if (!d) return null
  const date = new Date(d)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

/* ── CMS content ────────────────────────────────────────────────────────── */

// One parser for every design: the admin editor, the live page and round 3 read the same format.
export { parseContent as parseMarkdown, type Block } from '@/lib/insight-format'

/** **bold** and [links](…) spans; everything else is plain text. Unsafe link targets render as text. */
export function inline(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} className="font-semibold text-[#071A3D]">
          {part.slice(2, -2)}
        </strong>
      )
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (!link) return part
    const href = safeHref(link[2])
    if (!href) return link[1]
    const cls = 'font-semibold text-[#0B63CE] underline decoration-[#0B63CE]/30 underline-offset-[3px] hover:decoration-[#0B63CE]'
    return href.startsWith('/') || href.startsWith('#') ? (
      <Link key={i} href={href} className={cls}>{link[1]}</Link>
    ) : (
      <a key={i} href={href} className={cls} target="_blank" rel="noopener noreferrer">{link[1]}</a>
    )
  })
}

/* ── Related services (same keyword rules as the live CMS insight page) ── */

const S = {
  research: { title: 'Research Consulting Services', href: '/services/research' },
  me: { title: 'Monitoring & Evaluation Services', href: '/services/monitoring-evaluation' },
  data: { title: 'Data Analytics & Reporting Services', href: '/services/data-analytics-reporting' },
  survey: { title: 'Survey & Data Collection Services', href: '/service-lines/survey-data-collection' },
  baseline: { title: 'Baseline, Midline & Endline Assessments', href: '/service-lines/baseline-assessments' },
  feasibility: { title: 'Feasibility Studies & Market Assessments', href: '/service-lines/feasibility-market-assessments' },
  health: { title: 'Public Health Research & Epidemiology', href: '/services/public-health' },
  policy: { title: 'Policy Development & Strategic Advisory', href: '/services/policy-development-strategic-advisory' },
  agri: { title: 'Agriculture & Rural Development Consulting', href: '/services/agriculture-rural-transformation' },
}

export function relatedServices(text: string) {
  const s = text.toLowerCase()
  const has = (...w: string[]) => w.some((x) => s.includes(x))
  if (has('survey', 'data collection', 'field data', 'enumerator', 'questionnaire')) return [S.survey, S.research, S.data]
  if (has('baseline', 'midline', 'endline')) return [S.baseline, S.survey, S.me]
  if (has('feasibility', 'market assessment', 'market research', 'demand assessment', 'viability')) return [S.feasibility, S.research, S.data]
  if (has('hiv', 'health', 'epidemiology', 'immunization', 'immunisation', 'disease', 'drug use')) return [S.health, S.research, S.survey]
  if (has('monitoring', 'evaluation', 'meal', 'mel ', 'impact assessment')) return [S.me, S.research, S.data]
  if (has('policy', 'strategy', 'strategic', 'governance', 'regulatory')) return [S.policy, S.research, S.me]
  if (has('agriculture', 'farmer', 'rural', 'livelihood')) return [S.agri, S.research, S.survey]
  if (has('data', 'analytics', 'dashboard', 'gis', 'statistical')) return [S.data, S.research, S.me]
  return [S.research, S.me, S.data]
}
