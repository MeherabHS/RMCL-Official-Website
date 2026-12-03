import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { services, getServiceBySlug } from '@/lib/services-data'
import { ServiceDetailPage } from '@/components/ui/service-detail-page'
import { siteUrl } from '@/lib/seo'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    return {
      title: 'Service',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  return {
    title: service.metadata.title,
    description: service.metadata.description,

    alternates: {
      canonical: `${siteUrl}/services/${slug}`,
    },
  }
}

export default async function ServiceSlugPage({ params }: PageProps) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  return <ServiceDetailPage service={service} />
}