import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import { notFound } from 'next/navigation'
import { getAboutItemBySlug, getAboutItems } from '@/lib/cms-data'
import { R3AboutItem } from '@/components/preview3/pages/about/about-item'

// Rendered once and kept until an admin save clears it (lib/cms-revalidate.ts), so visits cost no rendering.
export const revalidate = false

// Tiles come from the admin, so none are pre-built; each is rendered on its first visit, then served from cache.
export async function generateStaticParams() {
  return []
}

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const item = await getAboutItemBySlug(slug).catch(() => null)
  if (item) return r3Meta(`/about/${slug}`, item.title, item.description)
  return { title: 'About', robots: { index: false, follow: false } }
}

/** CMS "About" sector item (published only), in the round 3 design. */
export default async function AboutItemPage({ params }: PageProps) {
  const { slug } = await params
  const item = await getAboutItemBySlug(slug).catch(() => null)
  if (!item) notFound()

  const all = await getAboutItems().catch(() => null)
  const related = all ? all.filter((i) => i.slug !== slug && i.published).slice(0, 3) : []

  return <R3AboutItem item={item} related={related} />
}
