import NextLink from 'next/link'
import type { ComponentProps } from 'react'

export const R3_BASE = '/preview/r3'

/** Site paths the round 3 preview has its own version of. Everything else stays on the live site. */
const PREVIEW_PREFIXES = ['/services', '/service-lines', '/case-studies', '/insights', '/team', '/contact', '/about', '/privacy', '/terms', '/credits']

/** Map a live-site path to its round 3 preview path ('/' and '/#x' go to the preview home). */
export function r3(href: string): string {
  if (!href.startsWith('/') || href.startsWith(R3_BASE) || href.startsWith('/assets')) return href
  if (href === '/') return R3_BASE
  if (href.startsWith('/#')) return R3_BASE + href.slice(1)
  return PREVIEW_PREFIXES.some((p) => href === p || href.startsWith(p + '/') || href.startsWith(p + '#')) ? R3_BASE + href : href
}

/** next/link that keeps internal links inside the preview. */
export default function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  return <NextLink href={typeof href === 'string' ? r3(href) : href} {...rest} />
}
