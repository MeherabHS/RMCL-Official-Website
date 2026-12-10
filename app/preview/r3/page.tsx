import type { Metadata } from 'next'
import { getInsightPosts } from '@/lib/cms-data'
import { insightItems } from '@/components/preview3/pages/insights/content'
import { BlueHero } from '@/components/preview3/blue-hero'
import Intro from '@/components/preview3/statement'
import ServicesIndex from '@/components/preview3/services-index'
import Sectors from '@/components/preview3/sectors'
import { Insights, Offices, Work } from '@/components/preview3/sections'
import { CloseCta } from '@/components/preview3/ui'

export const metadata: Metadata = {
  title: 'Round 3: Homepage',
  description: 'RMCL designs studies, runs fieldwork, evaluates programmes and turns data into policy advice in Bangladesh and East Africa.',
}
// Rendered once and kept until an admin save clears it (lib/cms-revalidate.ts), so visits cost no rendering.
export const revalidate = false

/**
 * Round 3 homepage: editorial and photograph-led, bright blue (#1E90FF) as the hero colour.
 * Field photographs are licensed Wikimedia Commons stand-ins (components/preview3/photo-credits.json)
 * until RMCL supplies its own. Fonts, header and footer come from ./layout.tsx.
 */
export default async function PreviewHomeR3() {
  const posts = await getInsightPosts().catch(() => null)
  const insights = insightItems(posts)

  return (
    <>
      {/* Hero option 2 (intro lands on the hero globe); option 1, the photo mosaic, is at ./hero-mosaic */}
      <BlueHero />
      <Intro />
      <ServicesIndex />
      <Sectors />
      <Work />
      <Offices />
      <Insights items={insights} />
      <CloseCta />
    </>
  )
}
