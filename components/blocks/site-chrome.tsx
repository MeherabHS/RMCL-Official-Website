'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Renders the legacy site navigation/footer everywhere except the redesign
 * previews under /preview and the admin panel, which bring their own chrome.
 */
export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  if (pathname?.startsWith('/preview') || pathname?.startsWith('/admin')) return null
  return <>{children}</>
}
