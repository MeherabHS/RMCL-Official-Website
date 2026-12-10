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
  const photo = db && !isPlaceholderImage(db.image) ? { src: db.image, alt: '' } : P.officeWall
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
            author: { '@id': ORG_ID },
            publisher: { '@id': ORG_ID },
          },
          breadcrumbJsonLd([
            ['Insights', '/insights'],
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
        content={db ? db.content : undefined}
        staticInsight={st ?? undefined}
        services={services}
        more={more}
      />
    </>
  )
}
