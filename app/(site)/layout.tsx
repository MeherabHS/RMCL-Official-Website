import type { ReactNode } from 'react'
import { R3Shell } from '@/components/preview3/shell'
import MotionRoot from '@/components/preview3/motion-root'

/** The public site: header, footer and fonts for every page outside /admin (a route group, so no URL prefix). */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <MotionRoot>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#071A3D] focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <R3Shell>{children}</R3Shell>
    </MotionRoot>
  )
}
