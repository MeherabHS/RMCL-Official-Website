import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import { FaqSection } from '@/components/preview3/faq'
import { TEAM_FAQS } from '@/components/preview3/pages/services/faqs'
import TeamPage from '@/components/preview3/pages/team/team-page'
import { HeroReveal } from '@/components/preview3/hero-reveal'
import { getPublicTeam } from '@/lib/team-source'
import { JsonLd, ORG_ID, breadcrumbJsonLd } from '@/lib/jsonld'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = r3Meta(
  '/team',
  'Our Team',
  "Meet RMCL's public health researchers, M&E specialists, statisticians, ICT experts and policy consultants working across Bangladesh and internationally.",
)

// Rendered once and kept until an admin save clears it (lib/cms-revalidate.ts), so visits cost no rendering.
export const revalidate = false

export default async function TeamPageR3() {
  const { all, leads, rest } = await getPublicTeam()
  return (
    <>
      {/* Navy cover: the team hero is bright blue itself */}
      <HeroReveal fill="#071A3D" />
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'Our Team',
            url: `${siteUrl}/team`,
            about: { '@id': ORG_ID },
            mainEntity: all.map((m) => ({
              '@type': 'Person',
              name: m.name,
              jobTitle: m.role,
              ...(m.imageUrl.startsWith('/') && { image: `${siteUrl}${m.imageUrl}` }),
              worksFor: { '@id': ORG_ID },
            })),
          },
          breadcrumbJsonLd([['Team', '/team']]),
        ]}
      />
      <TeamPage leads={leads} rest={rest} />
      <FaqSection faqs={TEAM_FAQS} id="team-faq" />
    </>
  )
}
