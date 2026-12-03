import type { Metadata } from 'next'
import { agricultureRuralTransformationServicePageData } from '@/lib/agriculture-rural-transformation-service-page-data'
import { AgricultureRuralTransformationDetailPage } from '@/components/ui/agriculture-rural-transformation-detail-page'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: agricultureRuralTransformationServicePageData.metadata.title,
  description:
    agricultureRuralTransformationServicePageData.metadata.description,

  alternates: {
    canonical: `${siteUrl}/services/agriculture-rural-transformation`,
  },
}

const agricultureRuralTransformationServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/agriculture-rural-transformation#service`,
  name: 'Agriculture & Rural Development Consulting Services',
  description:
    agricultureRuralTransformationServicePageData.metadata.description,
  url: `${siteUrl}/services/agriculture-rural-transformation`,
  serviceType: 'Agriculture & Rural Development Consulting Services',

  provider: {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'Research and Management Consultants Ltd',
    alternateName: 'RMCL',
    url: siteUrl,
  },

  areaServed: 'Worldwide',
}

const agricultureRuralTransformationBreadcrumbJsonLd = {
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
      name: 'Agriculture & Rural Development Consulting Services',
      item: `${siteUrl}/services/agriculture-rural-transformation`,
    },
  ],
}

export default function AgricultureRuralTransformationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            agricultureRuralTransformationServiceJsonLd
          ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            agricultureRuralTransformationBreadcrumbJsonLd
          ),
        }}
      />

      <AgricultureRuralTransformationDetailPage />
    </>
  )
}