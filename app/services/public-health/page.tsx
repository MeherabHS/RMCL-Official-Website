import type { Metadata } from 'next'
import { publicHealthServicePageData } from '@/lib/public-health-service-page-data'
import { PublicHealthDetailPage } from '@/components/ui/public-health-detail-page'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: publicHealthServicePageData.metadata.title,
  description: publicHealthServicePageData.metadata.description,

  alternates: {
    canonical: `${siteUrl}/services/public-health`,
  },
}

const publicHealthServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/services/public-health#service`,
  name: 'Public Health Research & Epidemiology Services',
  description: publicHealthServicePageData.metadata.description,
  url: `${siteUrl}/services/public-health`,
  serviceType: 'Public Health Research & Epidemiology Services',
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

const publicHealthBreadcrumbJsonLd = {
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
      name: 'Public Health Research & Epidemiology Services',
      item: `${siteUrl}/services/public-health`,
    },
  ],
}

export default function PublicHealthServicePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(publicHealthServiceJsonLd),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(publicHealthBreadcrumbJsonLd),
        }}
      />

      <PublicHealthDetailPage />
    </>
  )
}