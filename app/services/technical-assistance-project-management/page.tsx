import type { Metadata } from 'next'
import { technicalAssistancePmServicePageData } from '@/lib/technical-assistance-pm-service-page-data'
import { TechnicalAssistancePmDetailPage } from '@/components/ui/technical-assistance-pm-detail-page'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: technicalAssistancePmServicePageData.metadata.title,
  description: technicalAssistancePmServicePageData.metadata.description,

  alternates: {
    canonical: `${siteUrl}/services/technical-assistance-project-management`,
  },
}

const technicalAssistanceServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/technical-assistance-project-management#service`,
  name: 'Technical Assistance & Project Management Services',
  description: technicalAssistancePmServicePageData.metadata.description,
  url: `${siteUrl}/services/technical-assistance-project-management`,
  serviceType: 'Technical Assistance & Project Management Services',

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

const technicalAssistanceBreadcrumbJsonLd = {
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
      name: 'Technical Assistance & Project Management Services',
      item: `${siteUrl}/services/technical-assistance-project-management`,
    },
  ],
}

export default function TechnicalAssistanceProjectManagementPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(technicalAssistanceServiceJsonLd),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(technicalAssistanceBreadcrumbJsonLd),
        }}
      />

      <TechnicalAssistancePmDetailPage />
    </>
  )
}