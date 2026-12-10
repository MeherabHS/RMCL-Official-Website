import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import { getInsightPosts } from '@/lib/cms-data'
import { insightItems } from '@/components/preview3/pages/insights/content'
import HeroSection from '@/components/blocks/hero-section'
import { HeroReveal } from '@/components/preview3/hero-reveal'
import { ShiftingPlace } from '@/components/preview3/shifting-place'
import Intro from '@/components/preview3/statement'
import ServicesIndex from '@/components/preview3/services-index'
import Sectors from '@/components/preview3/sectors'
import { Insights, Offices, Work } from '@/components/preview3/sections'
import { CloseCta } from '@/components/preview3/ui'
import { FaqSection } from '@/components/preview3/faq'
import { HOME_FAQS } from '@/components/preview3/pages/services/faqs'

// The production homepage's title and canonical: this page becomes the homepage at rollout
// Names the three things RMCL is searched for: research, evaluation and consulting
export const metadata: Metadata = r3Meta(
  '/',
  { absolute: 'Research, Evaluation & Consulting Firm in Bangladesh | RMCL' },
  'Research, evaluation and public health consulting in Bangladesh: baseline to endline assessments, M&E and surveys for government and international clients.',
)
// Rendered once and kept until an admin save clears it (lib/cms-revalidate.ts), so visits cost no rendering.
export const revalidate = false

/**
 * Round 3 homepage, the chosen design: the live site's hero (white, office photo on the right) with the
 * globe zoom intro and the cycling place in the headline. Becomes the site's homepage at rollout.
 * Field photographs elsewhere are licensed stand-ins (components/preview3/photo-credits.json).
 */
export default async function PreviewHomeR3() {
  const posts = await getInsightPosts().catch(() => null)
  const insights = insightItems(posts)

  return (
    <>
      {/* The globe zoom intro: tiles open onto the hero, then the view zooms through one */}
      <HeroReveal />
      {/* The live site's hero, unchanged; the header reads data-hero-tone to stay solid over it */}
      <div data-hero-tone="light" data-live-hero>
        <HeroSection
          bottomRamp={false}
          wide
          // The live hero's gradient colours for the place
          place={<ShiftingPlace gradient={['#2B78B8', '#3BB1D9']} />}
          // Same left edge as .r3-wrap (20 / 40 / 64px inside a centred 1440px column), so the hero text lines up with the logo
          textInsetClassName="px-5 md:px-10 lg:pl-[max(40px,calc((100%_-_1440px)/2_+_40px))] xl:pl-[max(64px,calc((100%_-_1440px)/2_+_64px))]"
        />
      </div>
      <Intro />
      <ServicesIndex />
      <Sectors />
      <Work />
      <Offices />
      <Insights items={insights} />
      <FaqSection faqs={HOME_FAQS} id="home-faq" />
      <CloseCta />
    </>
  )
}
