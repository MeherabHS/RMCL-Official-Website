import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import { getInsightPosts } from '@/lib/cms-data'
import { Accent, CloseCta, PageHero } from '@/components/preview3/ui'
import { P } from '@/components/preview3/photos'
import { insightItems } from '@/components/preview3/pages/insights/content'
import { InsightsListing } from '@/components/preview3/pages/insights/listing'

export const metadata: Metadata = r3Meta(
  '/insights',
  'Research Insights & Evaluation Findings',
  'Findings, evaluation lessons and policy notes from RMCL fieldwork and analysis in Bangladesh and East Africa.',
)
// Rendered once and kept until an admin save clears it (lib/cms-revalidate.ts), so visits cost no rendering.
export const revalidate = false

/** Insights in the round 3 style: blue hero, the latest insight featured, then a numbered reading list. */
export default async function InsightsIndex() {
  const posts = await getInsightPosts().catch(() => null)
  const items = insightItems(posts)

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Insights' }]}
        title={
          <>
            What the <Accent t="blue">data</Accent> told us
          </>
        }
        intro="Findings, evaluation lessons and policy notes drawn from RMCL's fieldwork, data analysis and advisory assignments."
        photo={P.officeWall}
      />

      <InsightsListing items={items} />

      <CloseCta />
    </>
  )
}
