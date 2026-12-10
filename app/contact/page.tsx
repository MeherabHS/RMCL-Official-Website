import type { Metadata } from 'next'
import { JsonLd, ORG_ID, breadcrumbJsonLd } from '@/lib/jsonld'
import { siteUrl, ogImage } from '@/lib/seo'
import { ContactPage } from '../../components/ui/contact-page'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact RMCL in Dhaka or Nairobi about research, monitoring and evaluation, public health, policy advisory and development consulting assignments.',
  keywords: [
    'Contact RMCL',
    'Research Consulting Bangladesh',
    'Public Health Consulting Contact',
    'Monitoring and Evaluation Bangladesh',
    'Development Consulting Firm',
    'RMCL Dhaka Office',
  ],
  alternates: {
    canonical: 'https://rm-consultants.asia/contact',
  },
  openGraph: {
    images: [ogImage],
    title: 'Contact RMCL | Research & Management Consultants Ltd',
    description:
      'Get in touch with RMCL for research, public health, ICT, M&E, policy advisory, and development consulting services.',
    url: 'https://rm-consultants.asia/contact',
    type: 'website',
  },
}

export default function Contact() {
  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact RMCL',
            url: `${siteUrl}/contact`,
            about: { '@id': ORG_ID },
          },
          breadcrumbJsonLd([['Contact', '/contact']]),
        ]}
      />
      <ContactPage />
    </>
  )
}
