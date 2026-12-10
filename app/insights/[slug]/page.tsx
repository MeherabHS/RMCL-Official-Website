import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getInsightBySlug } from '@/lib/cms-data'
import { getInsight } from '@/lib/insights-data'
import { CmsInsightDetailPage } from '@/components/ui/cms-insight-detail-page'
import InsightDetailPage from '@/components/ui/insight-detail-page'
import { metaDescription, siteUrl } from '@/lib/seo'
import { JsonLd } from '@/lib/jsonld'

// Rendered once and kept until an admin save clears it (lib/cms-revalidate.ts), so visits cost no rendering.
export const revalidate = false

type PageProps = {
  params: Promise<{ slug: string }>
}

/** Absolute URL of a post's own image; null for the default placeholder the API stores when none is uploaded. */
function postImageUrl(image: string): string | null {
  if (!image || image === '/assets/img1.png' || !image.startsWith('/')) return null
  return `${siteUrl}${image}`
}

export async function generateStaticParams() {
  const { insightsData } = await import('@/lib/insights-data')

  return Object.keys(insightsData).map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const canonical = `${siteUrl}/insights/${slug}`

  // 1. Try CMS DB first
  const dbInsight = await getInsightBySlug(slug)

  if (dbInsight) {
    const image = postImageUrl(dbInsight.image)
    return {
      title: dbInsight.title,
      description: metaDescription(dbInsight.summary),

      alternates: {
        canonical,
      },

      // New admin posts share with their own image and dates instead of the site defaults.
      openGraph: {
        type: 'article',
        url: canonical,
        title: dbInsight.title,
        description: metaDescription(dbInsight.summary),
        publishedTime: new Date(dbInsight.createdAt).toISOString(),
        modifiedTime: new Date(dbInsight.updatedAt ?? dbInsight.createdAt).toISOString(),
        ...(image && { images: [{ url: image, alt: dbInsight.title }] }),
      },
    }
  }

  // 2. Fall back to static data
  const staticInsight = getInsight(slug)

  if (staticInsight) {
    return {
      title: staticInsight.title,
      description: metaDescription(staticInsight.summary),

      alternates: {
        canonical,
      },
    }
  }

  return {
    title: 'Insight',

    robots: {
      index: false,
      follow: false,
    },
  }
}

export default async function InsightPage({
  params,
}: PageProps) {
  const { slug } = await params
  const canonical = `${siteUrl}/insights/${slug}`

  // 1. Try CMS DB first
  const dbInsight = await getInsightBySlug(slug)

  if (dbInsight) {
    const articleJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${canonical}#article`,
      headline: dbInsight.title,
      description: metaDescription(dbInsight.summary),
      url: canonical,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonical,
      },

      datePublished: new Date(dbInsight.createdAt).toISOString(),
      dateModified: new Date(dbInsight.updatedAt ?? dbInsight.createdAt).toISOString(),
      ...(postImageUrl(dbInsight.image) && { image: postImageUrl(dbInsight.image) }),

      author: {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Research and Management Consultants Ltd',
        alternateName: 'RMCL',
        url: siteUrl,
      },

      publisher: {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Research and Management Consultants Ltd',
        alternateName: 'RMCL',
        url: siteUrl,
      },
    }

    const breadcrumbJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',

      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: siteUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Insights',
          item: `${siteUrl}/#insights`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: dbInsight.title,
          item: canonical,
        },
      ],
    }

    return (
      <>
        {/* JsonLd escapes "<" so admin-entered text can't close the script tag */}
        <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />

        <CmsInsightDetailPage post={dbInsight} />
      </>
    )
  }

  // 2. Fall back to static insights
  const staticInsight = getInsight(slug)

  if (staticInsight) {
    const articleJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${canonical}#article`,
      headline: staticInsight.title,
      description: metaDescription(staticInsight.summary),
      url: canonical,

      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonical,
      },

      author: {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Research and Management Consultants Ltd',
        alternateName: 'RMCL',
        url: siteUrl,
      },

      publisher: {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Research and Management Consultants Ltd',
        alternateName: 'RMCL',
        url: siteUrl,
      },
    }

    const breadcrumbJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',

      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: siteUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Insights',
          item: `${siteUrl}/#insights`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: staticInsight.title,
          item: canonical,
        },
      ],
    }

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleJsonLd),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbJsonLd),
          }}
        />

        <InsightDetailPage insight={staticInsight} />
      </>
    )
  }

  notFound()
}