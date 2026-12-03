import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  getAllServiceLineSlugs,
  getServiceLineBySlug,
} from '@/lib/service-lines-data'
import { ServiceLineDetailPage } from '@/components/ui/service-line-detail-page'
import { siteUrl } from '@/lib/seo'

type ServiceLinePageProps = {
  params: Promise<{
    slug: string
  }>
}

export function generateStaticParams() {
  return getAllServiceLineSlugs().map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({
  params,
}: ServiceLinePageProps): Promise<Metadata> {
  const { slug } = await params
  const line = getServiceLineBySlug(slug)

  if (!line) {
    return {
      title: 'Service Line',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  return {
    title: line.metadata.title,
    description: line.metadata.description,

    alternates: {
      canonical: `${siteUrl}/service-lines/${slug}`,
    },
  }
}

export default async function ServiceLinePage({
  params,
}: ServiceLinePageProps) {
  const { slug } = await params
  const line = getServiceLineBySlug(slug)

  if (!line) {
    notFound()
  }

  const serviceUrl = `${siteUrl}/service-lines/${slug}`

  const serviceLineJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${serviceUrl}#service`,
    name: line.title,
    description: line.metadata.description,
    url: serviceUrl,
    serviceType: line.title,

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
        name: 'Services',
        item: `${siteUrl}/#services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: line.title,
        item: serviceUrl,
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceLineJsonLd),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />

      <ServiceLineDetailPage line={line} />
    </>
  )
}