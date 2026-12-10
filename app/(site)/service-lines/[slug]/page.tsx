import type { Metadata } from 'next'
import { ogImage, siteUrl } from '@/lib/seo'
import { notFound } from 'next/navigation'
import ServicePage from '@/components/preview3/pages/services/service-page'
import { getServiceLineModel, serviceLineSlugs } from '@/components/preview3/pages/services/model'

type PageProps = { params: Promise<{ slug: string }> }

// Static export: only the slugs above exist
export const dynamicParams = false

export function generateStaticParams() {
  return serviceLineSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const m = getServiceLineModel(slug)
  if (!m) return { title: 'Service line' }
  // Canonical and share card point at the production path: these pages replace the live ones at the same URLs
  const url = `${siteUrl}${m.href}`
  return {
    title: m.metadata.title,
    description: m.metadata.description,
    alternates: { canonical: url },
    openGraph: { title: m.metadata.title, description: m.metadata.description, url, type: 'website', images: [ogImage] },
  }
}

export default async function R3ServiceLinePage({ params }: PageProps) {
  const { slug } = await params
  const m = getServiceLineModel(slug)
  if (!m) notFound()
  return <ServicePage m={m} />
}
