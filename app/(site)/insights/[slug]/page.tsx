import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import { JsonLd, ORG_ID, breadcrumbJsonLd } from '@/lib/jsonld'
import { metaDescription, siteUrl } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { getInsight, insightsData } from '@/lib/insights-data'
import { R3InsightArticle } from '@/components/preview3/pages/insights/article'
import { P } from '@/components/preview3/photos'
import { insightItems, relatedServices } from '@/components/preview3/pages/insights/content'
import { STUDY_FACTS } from '@/components/preview3/pages/insights/study-facts'
import { REPORT_ORDER, REPORT_STUDIES } from '@/components/preview3/pages/insights/report-studies'
import { CaseStudyView } from '@/components/preview3/pages/case-studies/case-study-view'
import { Accent } from '@/components/preview3/ui'

export const dynamicParams = false

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return [...Object.keys(insightsData), ...REPORT_ORDER].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const rs = REPORT_STUDIES[slug]
  if (rs) return r3Meta(`/insights/${slug}`, rs.shortTitle, metaDescription(rs.summary), 'article')
  const st = getInsight(slug)
  if (st) return r3Meta(`/insights/${slug}`, st.title, metaDescription(st.summary), 'article')
  return { title: 'Insight', robots: { index: false, follow: false } }
}

/* ── Page ───────────────────────────────────────────────────────────────── */

export default async function InsightDetail({ params }: PageProps) {
  const { slug } = await params
  // The nine reports use the case-study layout; the older static insights keep the article layout
  const rs = REPORT_STUDIES[slug]
  const st = rs ? null : getInsight(slug)
  if (!rs && !st) notFound()

  const title = rs ? rs.shortTitle : st!.title
  const summary = rs ? rs.summary : st!.summary
  const category = rs ? 'Report' : st!.category
  const cover = rs ? rs.cover : null
  const photo = P.officeWall
  const facts = STUDY_FACTS[slug]
  const services = relatedServices(`${title} ${summary} ${slug}`)

  const more = insightItems()
    .filter((i) => i.slug !== slug)
    .slice(0, 3)

  const at = REPORT_ORDER.indexOf(slug)
  const near = (d: number) => {
    const s = REPORT_ORDER[(at + d + REPORT_ORDER.length) % REPORT_ORDER.length]
    return { href: `/insights/${s}`, title: REPORT_STUDIES[s].shortTitle }
  }

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: title,
            description: summary,
            url: `${siteUrl}/insights/${slug}`,
            ...(cover ? { image: `${siteUrl}${cover}` } : {}),
            author: { '@id': ORG_ID },
            publisher: { '@id': ORG_ID },
            // The report the post summarises: who commissioned and funded it (facts from ./study-facts.ts)
            ...(facts
              ? {
                  isBasedOn: {
                    '@type': 'Report',
                    name: facts.report,
                    author: { '@id': ORG_ID },
                    sponsor: { '@type': 'Organization', name: facts.commissionedBy },
                    ...(facts.funder ? { funder: { '@type': 'Organization', name: facts.funder } } : {}),
                    ...(cover ? { image: `${siteUrl}${cover}` } : {}),
                  },
                }
              : {}),
          },
          breadcrumbJsonLd([
            ['Our work', '/case-studies'],
            [title, `/insights/${slug}`],
          ]),
        ]}
      />
      {rs ? (
        <CaseStudyView
          label="Report"
          kind={rs.kind}
          shortTitle={rs.shortTitle}
          title={facts?.report ?? rs.shortTitle}
          summary={rs.summary}
          facts={[
            ['Client', facts?.commissionedBy],
            ['Funded by', facts?.funder],
            ['Where', facts?.coverage ?? 'Bangladesh'],
            ['Published', facts?.published],
          ]
            .filter((r): r is [string, string] => Boolean(r[1]))
            .map(([label, value]) => ({ label, value }))}
          cover={rs.cover}
          sections={{ challenge: rs.challenge, role: rs.role, method: rs.method, activities: rs.examined, outputs: rs.outputs, value: rs.value }}
          activitiesTitle={
            <>
              {rs.examinedTitle[0]} <Accent>{rs.examinedTitle[1]}</Accent>
            </>
          }
          relatedServices={rs.relatedServices}
          prev={near(-1)}
          next={near(1)}
          noun="report"
        />
      ) : (
        <R3InsightArticle
          slug={slug}
          title={title}
          summary={summary}
          label={category}
          photo={photo}
          cover={cover}
          facts={facts}
          staticInsight={st ?? undefined}
          services={services}
          more={more}
        />
      )}
    </>
  )
}
