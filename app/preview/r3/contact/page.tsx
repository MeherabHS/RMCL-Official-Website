import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import ContactPage from '@/components/preview3/pages/contact/contact-page'
import { JsonLd, ORG_ID, breadcrumbJsonLd } from '@/lib/jsonld'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = r3Meta(
  '/contact',
  'Contact RMCL',
  'Contact RMCL in Dhaka or Nairobi about research, monitoring and evaluation, public health, policy advisory and development consulting assignments.',
)

export default function ContactPageR3() {
  return (
    <>
      <JsonLd
        data={[
          { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact RMCL', url: `${siteUrl}/contact`, about: { '@id': ORG_ID } },
          breadcrumbJsonLd([['Contact', '/contact']]),
        ]}
      />
      <ContactPage />
    </>
  )
}
