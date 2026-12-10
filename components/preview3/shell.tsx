import type { ReactNode } from 'react'
import { inter } from '@/lib/fonts'
import Header from './header'
import { SiteFooter } from './sections'
import './r3.css'

/** Class that applies the round 3 font and styles (r3.css is scoped under .r3). */
export const r3Root = `${inter.variable} r3`

/** Round 3 site shell: font, header and footer. Used by the public site (app/(site)/layout.tsx) and the admin live previews. */
export function R3Shell({ children }: { children: ReactNode }) {
  return (
    <div className={r3Root}>
      <Header />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  )
}
