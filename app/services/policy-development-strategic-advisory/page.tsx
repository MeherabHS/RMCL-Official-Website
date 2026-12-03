import type { Metadata } from 'next'
import { policyDevelopmentStrategicAdvisoryServicePageData } from '@/lib/policy-development-strategic-advisory-service-page-data'
import { PolicyDevelopmentStrategicAdvisoryDetailPage } from '@/components/ui/policy-development-strategic-advisory-detail-page'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: policyDevelopmentStrategicAdvisoryServicePageData.metadata.title,
  description:
    policyDevelopmentStrategicAdvisoryServicePageData.metadata.description,

  alternates: {
    canonical: `${siteUrl}/services/policy-development-strategic-advisory`,
  },
}

const policyStrategicAdvisoryServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/policy-development-strategic-advisory#service`,
  name: 'Policy Development & Strategic Advisory Services',
  description:
    policyDevelopmentStrategicAdvisoryServicePageData.metadata.description,
  url: `${siteUrl}/services/policy-development-strategic-advisory`,
  serviceType: 'Policy Development & Strategic Advisory Services',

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

const policyStrategicAdvisoryBreadcrumbJsonLd = {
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
      name: 'Policy Development & Strategic Advisory Services',
      item: `${siteUrl}/services/policy-development-strategic-advisory`,
    },
  ],
}

export default function PolicyDevelopmentStrategicAdvisoryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(policyStrategicAdvisoryServiceJsonLd),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(policyStrategicAdvisoryBreadcrumbJsonLd),
        }}
      />

      <PolicyDevelopmentStrategicAdvisoryDetailPage />
    </>
  )
}