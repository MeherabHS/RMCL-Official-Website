import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navigation from '@/components/blocks/navigation'
import Footer from '@/components/blocks/footer'
import { getInsightPosts } from '@/lib/cms-data'
import { CaseStudies, Closing, Hero, Insights, Sectors, Services } from '@/components/preview2/sections'
import { fallbackInsights } from '@/components/preview2/content'
import '@/components/preview2/home.css'

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-r2', display: 'swap' })

export const metadata: Metadata = { title: 'Round 2: Homepage' }
// Rendered once and kept until an admin save clears it (lib/cms-revalidate.ts), so visits cost no rendering.
export const revalidate = false

/**
 * Round 2 homepage. Same identity as the live site (white hero, bright-blue body, navy type),
 * with the layout, type scale and spacing tightened. The live nav and footer are reused as-is.
 */
export default async function PreviewHomeR2() {
  const posts = await getInsightPosts().catch(() => null)
  const insights =
    posts === null || posts === undefined
      ? fallbackInsights
      : posts.map((p) => ({ slug: p.slug, category: 'Research insight', title: p.title, summary: p.summary, image: p.image }))

  return (
    <div className={`${inter.variable} r2`}>
      <Navigation />
      <main id="main">
        <Hero />
        <Services />
        <Sectors />
        <CaseStudies />
        <Insights items={insights} />
        <Closing />
      </main>
      <Footer />
    </div>
  )
}
