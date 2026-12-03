import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import SiteChrome from '../components/blocks/site-chrome'
import { Inter } from 'next/font/google'
import './globals.css'

import Navigation from '../components/blocks/navigation'
import Footer from '../components/blocks/footer'
import GoToTopButton from '../components/blocks/go-to-top-button'
import PerfErrorFilter from '../components/blocks/perf-error-filter'
import GoogleAnalytics from '../components/GoogleAnalytics'

import {
  defaultDescription,
  defaultTitle,
  seoKeywords,
  siteUrl,
} from '@/lib/seo'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
})

const logoUrl = `${siteUrl}/assets/rmcl-logo.png`

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService', 'ResearchOrganization'],
  '@id': `${siteUrl}/#organization`,

  name: 'Research and Management Consultants Ltd',
  alternateName: [
    'RMCL',
    'Research & Management Consultants Ltd',
  ],
  legalName: 'Research and Management Consultants Ltd',

  url: siteUrl,

  logo: {
    '@type': 'ImageObject',
    url: logoUrl,
  },

  image: logoUrl,

  description: defaultDescription,

  foundingDate: '2018',

  slogan:
    'Evidence-driven research, consulting, and development solutions',

  email: 'info@rm-consultants.asia',
  telephone: '+8801842991971',

  address: {
    '@type': 'PostalAddress',
    streetAddress:
      '1286/3 Begum Rokeya Sarani, Kazipara',
    addressLocality: 'Dhaka',
    addressRegion: 'Dhaka',
    postalCode: '1216',
    addressCountry: 'BD',
  },

  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+8801842991971',
      contactType: 'business inquiries',
      email: 'info@rm-consultants.asia',
      areaServed: ['BD', 'KE'],
      availableLanguage: ['English', 'Bengali'],
    },
  ],

  areaServed: [
    {
      '@type': 'Country',
      name: 'Bangladesh',
    },
    {
      '@type': 'Country',
      name: 'Kenya',
    },
  ],

  knowsAbout: [
    'Research and evaluation',
    'Public health research',
    'Monitoring, evaluation and learning',
    'Development consulting',
    'Data analytics',
    'Policy and strategic advisory',
    'Digital transformation',
    'Agriculture and rural transformation',
    'Climate and environmental research',
    'Technical assistance',
  ],
 
 hasOfferCatalog: {
  '@type': 'OfferCatalog',
  name: 'RMCL Consulting, Research and Advisory Services',
  itemListElement: [
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Research Consultancy Services',
        serviceType:
          'Research consulting, study design, survey design, data collection, analysis and reporting',
        areaServed: 'Bangladesh',
        provider: { '@id': `${siteUrl}/#organization` },
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Monitoring and Evaluation Consultancy',
        serviceType:
          'Baseline, midline, endline, impact evaluation, third-party monitoring and MEAL systems',
        areaServed: 'Bangladesh',
        provider: { '@id': `${siteUrl}/#organization` },
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Public Health Consulting',
        serviceType:
          'Health systems research, epidemiological studies, operational research and public health analytics',
        areaServed: 'Bangladesh',
        provider: { '@id': `${siteUrl}/#organization` },
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Digital Transformation and Data Analytics',
        serviceType:
          'MIS development, dashboards, digital health, AI analytics, GIS mapping and data visualization',
        areaServed: 'Bangladesh',
        provider: { '@id': `${siteUrl}/#organization` },
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Policy Development and Strategic Advisory',
        serviceType:
          'Policy formulation, strategic planning, institutional strengthening, stakeholder consultation and advisory support',
        areaServed: 'Bangladesh',
        provider: { '@id': `${siteUrl}/#organization` },
      },
    },
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'Agriculture and Rural Transformation Consulting',
        serviceType:
          'Agriculture research, rural transformation, farmer service assessments, digital agriculture and smart card policy advisory',
        areaServed: 'Bangladesh',
        provider: { '@id': `${siteUrl}/#organization` },
      },
    },
  ],
},

  sameAs: [
    'https://bd.linkedin.com/company/rm-consultants-asia',
    'https://www.facebook.com/RM.Consultants.Ltd/',
  ],
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,

  name: 'Research and Management Consultants Ltd',
  alternateName: 'RMCL',

  url: siteUrl,

  inLanguage: 'en',

  publisher: {
    '@id': `${siteUrl}/#organization`,
  },
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: defaultTitle,
    template: '%s | RMCL Bangladesh',
  },

  description: defaultDescription,
  keywords: seoKeywords,
  applicationName:
    'Research and Management Consultants Ltd',

  category: 'Consulting and Research',

  authors: [
    {
      name: 'Research and Management Consultants Ltd',
      url: siteUrl,
    },
  ],

  creator: 'Research and Management Consultants Ltd',
  publisher: 'Research and Management Consultants Ltd',

  icons: {
    icon: [
      {
        url: '/assets/rmcl-logo.png',
        type: 'image/png',
      },
    ],
    shortcut: '/assets/rmcl-logo.png',
    apple: '/assets/rmcl-logo.png',
  },

  openGraph: {
  title: 'Research & Management Consulting Firm in Bangladesh | RMCL',
  description: defaultDescription,
  url: siteUrl,
  siteName: 'Research and Management Consultants Ltd',
  locale: 'en_US',
  type: 'website',
  images: [
    {
      url: logoUrl,
      width: 1200,
      height: 630,
      alt: 'Research and Management Consultants Ltd',
    },
  ],
},

  twitter: {
  card: 'summary_large_image',
  title: 'Research & Management Consulting Firm in Bangladesh | RMCL',
  description: defaultDescription,
  images: [logoUrl],
},

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.className} scroll-smooth scroll-pt-28 md:scroll-pt-32`}
    >
      <body style={{ margin: 0, padding: 0 }}>
        {/* Plain JSON-LD in the server HTML so every crawler (not only JS-rendering ones) reads it. */}
        <script
          id="rmcl-organization-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
          }}
        />

        <script
          id="rmcl-website-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, '\\u003c'),
          }}
        />

        <GoogleAnalytics />
        <PerfErrorFilter />
        <SiteChrome>
          <Navigation />
        </SiteChrome>

        {children}

        <SiteChrome>
          <Footer />
          <GoToTopButton />
        </SiteChrome>
      </body>
    </html>
  )
}