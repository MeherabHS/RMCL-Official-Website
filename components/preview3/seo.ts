import type { Metadata } from 'next'
import { ogImage, siteUrl } from '@/lib/seo'

/**
 * Metadata for a round 3 page at its production path: canonical URL and share card point at the live
 * address, because these pages replace the live ones at the same URLs (and inherit their search history).
 */
export function r3Meta(
  path: string,
  title: string | { absolute: string },
  description: string,
  type: 'website' | 'article' = 'website',
): Metadata {
  const url = path === '/' ? siteUrl : `${siteUrl}${path}`
  const ogTitle = typeof title === 'string' ? title : title.absolute
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: ogTitle, description, url, type, images: [ogImage] },
  }
}
