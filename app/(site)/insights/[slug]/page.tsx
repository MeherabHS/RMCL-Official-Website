import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import { JsonLd, ORG_ID, breadcrumbJsonLd } from '@/lib/jsonld'
import { metaDescription, siteUrl } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { getInsightBySlug, getInsightPosts } from '@/lib/cms-data'
import { getInsight, insightsData } from '@/lib/insights-data'
import { R3InsightArticle } from '@/components/preview3/pages/insights/article'
import { P } from '@/components/preview3/photos'
import { isPlaceholderImage } from '@/components/preview3/photos'
import { formatDate, insightItems, relatedServices } from '@/components/preview3/pages/insights/content'
import { STUDY_FACTS } from '@/components/preview3/pages/insights/study-facts'

// Rendered once and kept until an admin save clears it (lib/cms-revalidate.ts), so visits cost no rendering.
export const revalidate = false

type PageProps = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return Object.keys(insightsData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const db = await getInsightBySlug(slug).catch(() => null)
  if (db) return r3Meta(`/insights/${slug}`, db.title, metaDescription(db.summary), 'article')
  const st = getInsight(slug)
  if (st) return r3Meta(`/insights/${slug}`, st.title, metaDescription(st.summary), 'article')
  return { title: 'Insight', robots: { index: false, follow: false } }
}

/* ── Page ───────────────────────────────────────────────────────────────── */

export default async function InsightDetail({ params }: PageProps) {
  const { slug } = await params
  const db = await getInsightBySlug(slug).catch(() => null)
  const st = db ? null : getInsight(slug)
  if (!db && !st) notFound()

  const title = db ? db.title : st!.title
  const summary = db ? db.summary : st!.summary
  const category = db ? 'Research Insight' : st!.category
  const date = db ? formatDate(db.createdAt) : null
  // CMS post images are report covers: shown whole as a document (see R3InsightArticle), not as a photo
  const cover = db && !isPlaceholderImage(db.image) ? db.image : null
  const photo = P.officeWall
  const facts = STUDY_FACTS[slug]
  const services = relatedServices(`${title} ${summary} ${slug}`)

  const posts = await getInsightPosts().catch(() => null)
  const more = insightItems(posts)
    .filter((i) => i.slug !== slug)
    .slice(0, 3)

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
            ...(db ? { datePublished: new Date(db.createdAt).toISOString() } : {}),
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
      <R3InsightArticle
        slug={slug}
        title={title}
        summary={summary}
        label={date ? `${category} · ${date}` : category}
        photo={photo}
        cover={cover}
        facts={facts}
        content={db ? db.content : undefined}
        staticInsight={st ?? undefined}
        services={services}
        more={more}
      />
    </>
  )
}
