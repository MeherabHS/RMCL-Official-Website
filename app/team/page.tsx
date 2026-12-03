import type { Metadata } from 'next'
import TeamPageClient from './team-client'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export const metadata: Metadata = {
  title: 'Our Team',
  description:
    'Meet the multidisciplinary team of RMCL including public health researchers, M&E specialists, statisticians, ICT experts, policy consultants, and development professionals working across Bangladesh and internationally.',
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
    title: 'RMCL Team | Research & Development Experts',
    description:
      'Meet the multidisciplinary experts and consultants of RMCL working in public health, research, ICT, monitoring and evaluation, climate, and development sectors.',
    url: 'https://rm-consultants.asia/team',
    type: 'website',
  },
}

export default function TeamPage() {
  return <TeamPageClient />
}
