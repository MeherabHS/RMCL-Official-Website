import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Barlow, Barlow_Semi_Condensed, Source_Serif_4 } from 'next/font/google'
import MotionRoot from '@/components/preview/motion-root'
import PreviewSwitcher from '@/components/preview/preview-switcher'

// Barlow is a DIN-style grotesque, the closest open face to the lettering in the RMCL logo.
const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow',
  display: 'swap',
  preload: false, // only rounds 1–2 use these; don't make every preview page (incl. round 3) download them up front
})
const barlowSemi = Barlow_Semi_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-barlow-semi',
  display: 'swap',
  preload: false, // only rounds 1–2 use these; don't make every preview page (incl. round 3) download them up front
})
const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif',
  display: 'swap',
  preload: false, // only rounds 1–2 use these; don't make every preview page (incl. round 3) download them up front
})

export const metadata: Metadata = {
  title: { default: 'Redesign previews', template: '%s | RMCL preview' },
  // Previews must never be indexed.
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
}

export default function PreviewLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${barlow.variable} ${barlowSemi.variable} ${sourceSerif.variable} rm min-h-screen`}>
      <MotionRoot>
        <a href="#main" className="rm-skip">Skip to content</a>
        {children}
        <PreviewSwitcher />
      </MotionRoot>
    </div>
  )
}
