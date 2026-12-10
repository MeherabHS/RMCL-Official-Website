import HeroSection from '../components/blocks/hero-section'
import ServicesSection from '../components/blocks/services-section'
import AboutUsSection from '../components/ui/about-us-section'
import InsightsSection from '../components/blocks/insights-section'
import { getAboutItems, getInsightPosts } from '@/lib/cms-data'
import type { Metadata } from 'next'
import { siteUrl } from '@/lib/seo'
// ISR: revalidate every 60 seconds (cache is also invalidated on admin save via revalidatePath)
// Rendered once and kept until an admin save clears it (lib/cms-revalidate.ts), so visits cost no rendering.
export const revalidate = false
export const metadata: Metadata = {
  alternates: {
    canonical: siteUrl,
  },
}
export default async function Home() {
  const [aboutItems, insightPosts] = await Promise.all([
    getAboutItems(),
    getInsightPosts(),
  ])

  // null  = CMS not initialized → components use static fallback
  // []    = CMS initialized but admin cleared all → components show empty
  // [...] = CMS initialized with items → components show DB items

  return (
    <main className="relative bg-[#1E90FF] overflow-x-hidden">
      <HeroSection />

      <ServicesSection />
<AboutUsSection />
<InsightsSection cmsPosts={insightPosts} />
    </main>
  )
}
			
