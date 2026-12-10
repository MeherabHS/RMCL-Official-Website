import type { Metadata } from 'next'
import { JsonLd, ORG_ID, breadcrumbJsonLd } from '@/lib/jsonld'
import { ogImage, siteUrl } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { getAllCaseStudySlugs } from '@/lib/case-studies-data'
import { CASE_COVER, r3CaseStudies, r3CaseStudy, sectorShort } from '@/components/preview3/pages/case-studies/shared'
import { CaseStudyView } from '@/components/preview3/pages/case-studies/case-study-view'

type Props = { params: Promise<{ slug: string }> }

// Static export: only the slugs above exist
export const dynamicParams = false

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = r3CaseStudy(slug)
  if (!study) return { title: 'Case Study' }
  // Canonical and share card point at the production path: these pages replace the live ones at the same URLs
  const url = `${siteUrl}/case-studies/${slug}`
  return {
    title: study.metadata.title,
    description: study.metadata.description,
    alternates: { canonical: url },
    openGraph: { title: study.metadata.title, description: study.metadata.description, url, type: 'article', images: [ogImage] },
  }
}

export default async function CaseStudyR3({ params }: Props) {
  const { slug } = await params
  const study = r3CaseStudy(slug)
  if (!study) notFound()

  const all = r3CaseStudies()
  const at = all.findIndex((c) => c.slug === slug)
  const prev = all[(at - 1 + all.length) % all.length]
  const next = all[(at + 1) % all.length]

  const facts = [
    { label: 'Sector', value: study.sector },
    { label: 'Where', value: study.geography },
    { label: 'Assignment type', value: study.assignmentType },
    { label: 'Client', value: study.clientType },
  ]

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: study.title,
            description: study.metadata.description,
            url: `${siteUrl}/case-studies/${slug}`,
            author: { '@id': ORG_ID },
            publisher: { '@id': ORG_ID },
            about: study.sector,
          },
          breadcrumbJsonLd([
            ['Our work', '/case-studies'],
            [study.shortTitle, `/case-studies/${slug}`],
          ]),
        ]}
      />
      <CaseStudyView
        label="Case study"
        kind={sectorShort(study.sector)}
        shortTitle={study.shortTitle}
        title={study.title}
        summary={study.summary}
        facts={facts}
        cover={CASE_COVER[slug]}
        sections={{
          challenge: [...study.challenge],
          role: [...study.rmclRole],
          method: [...study.methodology],
          activities: [...study.keyActivities],
          outputs: [...study.outputs],
          value: [...study.valueDelivered],
        }}
        relatedServices={[...study.relatedServices]}
        prev={{ href: `/case-studies/${prev.slug}`, title: prev.shortTitle }}
        next={{ href: `/case-studies/${next.slug}`, title: next.shortTitle }}
        noun="case study"
      />
    </>
  )
}
