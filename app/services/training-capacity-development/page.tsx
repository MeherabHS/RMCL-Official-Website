import type { Metadata } from 'next'
import { trainingCapacityServicePageData } from '@/lib/training-capacity-service-page-data'
import { TrainingCapacityDetailPage } from '@/components/ui/training-capacity-detail-page'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: trainingCapacityServicePageData.metadata.title,
  description: trainingCapacityServicePageData.metadata.description,

  alternates: {
    canonical: `${siteUrl}/services/training-capacity-development`,
  },
}

const trainingCapacityServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/training-capacity-development#service`,
  name: 'Training & Capacity Development Services',
  description: trainingCapacityServicePageData.metadata.description,
  url: `${siteUrl}/services/training-capacity-development`,
  serviceType: 'Training & Capacity Development Services',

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

const trainingCapacityBreadcrumbJsonLd = {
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
      name: 'Training & Capacity Development Services',
      item: `${siteUrl}/services/training-capacity-development`,
    },
  ],
}

export default function TrainingCapacityDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(trainingCapacityServiceJsonLd),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(trainingCapacityBreadcrumbJsonLd),
        }}
      />

      <TrainingCapacityDetailPage />
    </>
  )
}