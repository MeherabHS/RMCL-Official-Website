import type { Metadata } from 'next'
import { dataAnalyticsServicePageData } from '@/lib/data-analytics-service-page-data'
import { DataAnalyticsDetailPage } from '@/components/ui/data-analytics-detail-page'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: dataAnalyticsServicePageData.metadata.title,
  description: dataAnalyticsServicePageData.metadata.description,

  alternates: {
    canonical: `${siteUrl}/services/data-analytics-reporting`,
  },
}

const dataAnalyticsServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/data-analytics-reporting#service`,
  name: 'Data Analytics & Reporting Services',
  description: dataAnalyticsServicePageData.metadata.description,
  url: `${siteUrl}/services/data-analytics-reporting`,
  serviceType: 'Data Analytics & Reporting Services',

  provider: {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'Research and Management Consultants Ltd',
    alternateName: 'RMCL',
    url: siteUrl,
  },

  areaServed: 'Worldwide',
}

const dataAnalyticsBreadcrumbJsonLd = {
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
      name: 'Services',
      item: `${siteUrl}/#services`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Data Analytics & Reporting Services',
      item: `${siteUrl}/services/data-analytics-reporting`,
    },
  ],
}

export default function DataAnalyticsReportingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dataAnalyticsServiceJsonLd),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dataAnalyticsBreadcrumbJsonLd),
        }}
      />

      <DataAnalyticsDetailPage />
    </>
  )
}