import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import { FaqSection } from '@/components/preview3/faq'
import { TEAM_FAQS } from '@/components/preview3/pages/services/faqs'
import TeamPage from '@/components/preview3/pages/team/team-page'
import { HeroReveal } from '@/components/preview3/hero-reveal'
import { LEAD_IDS, members as all } from '@/lib/team-data'
import { JsonLd, ORG_ID, breadcrumbJsonLd } from '@/lib/jsonld'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = r3Meta(
  '/team',
  'Our Team',
  "Meet RMCL's public health researchers, M&E specialists, statisticians, ICT experts and policy consultants working across Bangladesh and internationally.",
)

// The team lives in lib/team-data.ts, in the live site's order; LEAD_IDS picks who gets a leadership card
const leads = all.filter((m) => LEAD_IDS.includes(m.id))
const rest = all.filter((m) => !LEAD_IDS.includes(m.id))

export default function TeamPageR3() {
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
