/**
 * Server-rendered JSON-LD helpers. Every node points at the one Organization node
 * declared in app/layout.tsx (`${siteUrl}/#organization`) instead of repeating it.
 */
import { siteName, siteUrl } from '@/lib/seo'

export const ORG_ID = `${siteUrl}/#organization`

/** Renders JSON-LD in the server HTML (not next/script), so every crawler reads it. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

/** BreadcrumbList from [name, path] pairs; the first item is always Home. */
export function breadcrumbJsonLd(trail: [name: string, path: string][]) {
  const items: [string, string][] = [['Home', '/'], ...trail]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: path === '/' ? siteUrl : `${siteUrl}${path}`,
    })),
  }
}

/** A Service offered by the Organization. */
export function serviceJsonLd({
  path,
  name,
  description,
  serviceType,
}: {
  path: string
  name: string
  description: string
  serviceType?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteUrl}${path}#service`,
    name,
    description,
    url: `${siteUrl}${path}`,
    serviceType: serviceType ?? name,
    provider: { '@id': ORG_ID, '@type': 'Organization', name: siteName, url: siteUrl },
    areaServed: [
      { '@type': 'Country', name: 'Bangladesh' },
      { '@type': 'Country', name: 'Kenya' },
    ],
  }
}

/** The two offices, as places of the Organization (facts from the contact page). */
export const officeNodes = [
  {
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/contact#dhaka`,
    name: `${siteName} - Dhaka (Headquarters)`,
    parentOrganization: { '@id': ORG_ID },
    url: `${siteUrl}/contact`,
    telephone: '+8801842991971',
    email: 'info@rm-consultants.asia',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1286/3 Begum Rokeya Sarani, Level A-05, Kazipara',
      addressLocality: 'Dhaka',
      postalCode: '1216',
      addressCountry: 'BD',
    },
  },
  {
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/contact#nairobi`,
    name: `${siteName} - Nairobi (East Africa Regional Office)`,
    parentOrganization: { '@id': ORG_ID },
    url: `${siteUrl}/contact`,
    email: 'info@rm-consultants.asia',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'P.O. Box 201-00200, Nbaruk Road, Golf Course',
      addressLocality: 'Nairobi',
      addressCountry: 'KE',
    },
  },
]
