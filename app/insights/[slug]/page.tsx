import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getInsightBySlug } from '@/lib/cms-data'
import { getInsight } from '@/lib/insights-data'
import { CmsInsightDetailPage } from '@/components/ui/cms-insight-detail-page'
import InsightDetailPage from '@/components/ui/insight-detail-page'
import { siteUrl } from '@/lib/seo'

// ISR: revalidate every 60 seconds
export const revalidate = 60

type PageProps = {
  params: Promise<{ slug: string }>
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
    return {
      title: dbInsight.title,
      description: dbInsight.summary,

      alternates: {
        canonical,
      },
    }
  }

  // 2. Fall back to static data
  const staticInsight = getInsight(slug)

  if (staticInsight) {
    return {
      title: staticInsight.title,
      description: staticInsight.summary,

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
      description: dbInsight.summary,
      url: canonical,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonical,
      },

      datePublished: new Date(dbInsight.createdAt).toISOString(),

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
      description: staticInsight.summary,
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