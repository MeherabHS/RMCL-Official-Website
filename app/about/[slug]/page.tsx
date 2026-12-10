import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AboutDetailPage } from '@/components/ui/about-detail-page'
import { getAboutItemBySlug, getAboutItems } from '@/lib/cms-data'
import { metaDescription, siteUrl } from '@/lib/seo'

// Rendered once and kept until an admin save clears it (lib/cms-revalidate.ts), so visits cost no rendering.
export const revalidate = false

// Tiles come from the admin, so none are pre-built; each is rendered on its first visit, then served from cache.
export async function generateStaticParams() {
  return []
}

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params

  // Only serve published items — getAboutItemBySlug filters by published: true
  const item = await getAboutItemBySlug(slug)

  if (item) {
    return {
      title: item.title,
      description: metaDescription(item.description),

      alternates: {
        canonical: `${siteUrl}/about/${slug}`,
      },
    }
  }

  return {
    title: 'About',
    robots: {
      index: false,
      follow: false,
    },
  }
}

export default async function AboutSlugPage({ params }: PageProps) {
  const { slug } = await params

  // Only serve published items — unpublished returns 404
  const item = await getAboutItemBySlug(slug)

  if (!item) {
    notFound()
  }

  // Fetch all published items for "related" section
  const allItems = await getAboutItems()
  const relatedItems = allItems
    ? allItems.filter((i) => i.slug !== slug && i.published).slice(0, 3)
    : []

  return <AboutDetailPage item={item} relatedItems={relatedItems} />
}
