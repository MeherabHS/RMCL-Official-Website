import type { Metadata } from 'next'
import { researchServicePageData } from '@/lib/research-service-page-data'
import { ResearchServiceDetailPage } from '@/components/ui/research-service-detail-page'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: researchServicePageData.metadata.title,
  description: researchServicePageData.metadata.description,

  alternates: {
    canonical: `${siteUrl}/services/research`,
  },
}

const researchServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/research#service`,
  name: 'Research Consulting Services',
  description: researchServicePageData.metadata.description,
  url: `${siteUrl}/services/research`,
  serviceType: 'Research Consulting Services',
  provider: {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'Research and Management Consultants Ltd',
    alternateName: 'RMCL',
    url: siteUrl,
  },
  areaServed: [
    {
      '@type': 'Country',
      name: 'Bangladesh',
    },
    'Worldwide',
  ],
}

const researchBreadcrumbJsonLd = {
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
      name: 'Research Consulting Services',
      item: `${siteUrl}/services/research`,
    },
  ],
}

export default function ResearchServicePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(researchServiceJsonLd),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(researchBreadcrumbJsonLd),
        }}
      />

      <ResearchServiceDetailPage />
    </>
  )
}