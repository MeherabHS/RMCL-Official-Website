import type { Metadata } from 'next'
import { MonitoringEvaluationDetailPage } from '@/components/ui/monitoring-evaluation-detail-page'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Monitoring & Evaluation Consulting Services in Bangladesh',
  description:
    'RMCL provides monitoring and evaluation consulting services in Bangladesh, including MEAL systems, third-party monitoring, baseline and endline studies, impact assessments, programme evaluations, and adaptive learning support.',

  alternates: {
    canonical: `${siteUrl}/services/monitoring-evaluation`,
  },

  openGraph: {
    title:
      'Monitoring & Evaluation Consulting Services in Bangladesh | RMCL',
    description:
      'RMCL provides MEAL systems, programme evaluations, third-party monitoring, baseline and endline studies, impact assessments, and adaptive learning support in Bangladesh.',
    url: `${siteUrl}/services/monitoring-evaluation`,
    type: 'website',
  },
}

const monitoringEvaluationServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/monitoring-evaluation#service`,
  name: 'Monitoring & Evaluation Consulting Services',
  description: metadata.description,
  url: `${siteUrl}/services/monitoring-evaluation`,
  serviceType: 'Monitoring & Evaluation Consulting Services',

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

const monitoringEvaluationBreadcrumbJsonLd = {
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
      name: 'Monitoring & Evaluation Consulting Services',
      item: `${siteUrl}/services/monitoring-evaluation`,
    },
  ],
}

export default function MonitoringEvaluationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(monitoringEvaluationServiceJsonLd),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            monitoringEvaluationBreadcrumbJsonLd
          ),
        }}
      />

      <MonitoringEvaluationDetailPage />
    </>
  )
}