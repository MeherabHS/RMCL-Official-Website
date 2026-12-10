import { ogImage } from '@/lib/seo'
import type { Metadata } from 'next'
import TeamPageClient from './team-client'
import { getPublicTeam } from '@/lib/team-source'
import { JsonLd, ORG_ID, breadcrumbJsonLd } from '@/lib/jsonld'

// Static: rendered once, re-rendered only when the team is changed in the admin (lib/cms-revalidate.ts).
export const revalidate = false

export const metadata: Metadata = {
  title: 'Our Team',
  description:
    "Meet RMCL's public health researchers, M&E specialists, statisticians, ICT experts and policy consultants working across Bangladesh and internationally.",
  keywords: [
    'RMCL Team',
    'Public Health Experts Bangladesh',
    'Research Consultants Bangladesh',
    'Monitoring and Evaluation Experts',
    'Development Consultants',
    'ICT Experts Bangladesh',
  ],
  alternates: {
    canonical: 'https://rm-consultants.asia/team',
  },
  openGraph: {
    images: [ogImage],
    title: 'RMCL Team | Research & Development Experts',
    description:
      'Meet the multidisciplinary experts and consultants of RMCL working in public health, research, ICT, monitoring and evaluation, climate, and development sectors.',
    url: 'https://rm-consultants.asia/team',
    type: 'website',
  },
}

export default async function TeamPage() {
  const { all } = await getPublicTeam()
  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'Our Team',
            url: 'https://rm-consultants.asia/team',
            about: { '@id': ORG_ID },
          },
          breadcrumbJsonLd([['Team', '/team']]),
        ]}
      />
      <TeamPageClient members={all} />
    </>
  )
}
