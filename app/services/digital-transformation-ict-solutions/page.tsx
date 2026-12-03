import type { Metadata } from 'next'
import { digitalTransformationIctSolutionsServicePageData } from '@/lib/digital-transformation-ict-solutions-service-page-data'
import { DigitalTransformationIctSolutionsDetailPage } from '@/components/ui/digital-transformation-ict-solutions-detail-page'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: digitalTransformationIctSolutionsServicePageData.metadata.title,
  description:
    digitalTransformationIctSolutionsServicePageData.metadata.description,

  alternates: {
    canonical: `${siteUrl}/services/digital-transformation-ict-solutions`,
  },
}

const digitalTransformationServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/digital-transformation-ict-solutions#service`,
  name: 'Digital Transformation & ICT Solutions',
  description:
    digitalTransformationIctSolutionsServicePageData.metadata.description,
  url: `${siteUrl}/services/digital-transformation-ict-solutions`,
  serviceType: 'Digital Transformation & ICT Solutions',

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

const digitalTransformationBreadcrumbJsonLd = {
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
      name: 'Digital Transformation & ICT Solutions',
      item: `${siteUrl}/services/digital-transformation-ict-solutions`,
    },
  ],
}

export default function DigitalTransformationIctSolutionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(digitalTransformationServiceJsonLd),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(digitalTransformationBreadcrumbJsonLd),
        }}
      />

      <DigitalTransformationIctSolutionsDetailPage />
    </>
  )
}