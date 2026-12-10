import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  getAllCaseStudySlugs,
  getCaseStudyBySlug,
} from '@/lib/case-studies-data'
import { CaseStudyDetailPage } from '@/components/ui/case-study-detail-page'
import { siteUrl, ogImage } from '@/lib/seo'

type CaseStudyPageProps = {
  params: Promise<{
    slug: string
  }>
}

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)

  if (!study) {
    return {
      title: 'Case Study',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const caseStudyUrl = `${siteUrl}/case-studies/${slug}`

  return {
    title: study.metadata.title,
    description: study.metadata.description,

    alternates: {
      canonical: caseStudyUrl,
    },

    openGraph: {
    images: [ogImage],
      title: study.metadata.title,
      description: study.metadata.description,
      url: caseStudyUrl,
      type: 'article',
    },
  }
}

export default async function CaseStudyPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)

  if (!study) {
    notFound()
  }

  const caseStudyUrl = `${siteUrl}/case-studies/${slug}`

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',

    '@id': `${caseStudyUrl}#article`,

    headline: study.title,
    description: study.metadata.description,
    url: caseStudyUrl,

    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': caseStudyUrl,
    },

    articleSection: study.sector,

    author: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Research and Management Consultants Ltd',
      alternateName: 'RMCL',
      url: siteUrl,
    },

    publisher: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Research and Management Consultants Ltd',
      alternateName: 'RMCL',
      url: siteUrl,
    },

    about: [
      {
        '@type': 'Thing',
        name: study.assignmentType,
      },
      {
        '@type': 'Place',
        name: study.geography,
      },
    ],
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',

    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: study.shortTitle,
        item: caseStudyUrl,
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />

      <CaseStudyDetailPage study={study} />
    </>
  )
}
