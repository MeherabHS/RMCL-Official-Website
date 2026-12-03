import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteHeader from '@/components/preview/site-header'
import SiteFooter from '@/components/preview/site-footer'
import ReportCover from '@/components/preview/report-cover'
import { Rules } from '@/components/preview/brand'
import { wrap, ContactBand } from '@/components/preview/sections'
import { publications, insights } from '@/lib/preview-content'

export const metadata: Metadata = { title: 'A · Publications' }

const NAV = [
  { label: 'Home (D)', href: '/preview/results-chain' },
  { label: 'Publications', href: '/preview/publications' },
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Team', href: '/team' },
]

export default function PublicationsPreview() {
  const [featured, ...rest] = publications
  const featuredInsight = insights.find((i) => i.slug === featured.insight)
  return (
    <>
      <SiteHeader links={NAV} cta={{ label: 'Request capability statement', href: '/contact' }} />
      <main id="main">
        <section aria-labelledby="hero-title" className="pt-14 md:pt-20">
          <div className={`${wrap} grid gap-6`}>
            <h1 id="hero-title" className="font-rm-display text-[clamp(2.6rem,6vw,4.8rem)] font-bold leading-[0.98] tracking-[-0.015em] text-rm-navy">Publications</h1>
            <p className="max-w-[56ch] text-rm-lg text-rm-mute">Study reports, guidelines and research briefs from our work with ministries, UN agencies and NGOs.</p>
            <Rules className="mt-6" />
          </div>
        </section>

        {/* Featured report: the real cover and its study profile */}
        <section aria-labelledby="featured-title" className="py-16">
          <div className={`${wrap} grid gap-12 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16`}>
            <ReportCover title={featured.title} kind={featured.kind} cover={featured.cover} className="w-full max-w-[340px]" />
            <div className="grid content-start gap-6">
              <p className="text-rm-sm font-medium text-rm-mid">{featured.kind} · {featured.date}</p>
              <h2 id="featured-title" className="max-w-[24ch] font-rm-display text-rm-3xl font-semibold leading-[1.08] text-rm-navy md:text-rm-4xl">{featured.title}</h2>
              <p className="max-w-[62ch] font-rm-serif text-[1.15rem] leading-[1.7] text-rm-ink">{featuredInsight ? featuredInsight.overview : featured.blurb}</p>
              <dl className="grid grid-cols-2 border-y border-rm-line text-rm-sm md:grid-cols-4">
                {[
                  ['Commissioned by', featured.client],
                  ['With', featured.partner],
                  ['Coverage', featured.place],
                  ['Published', featured.date],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-rm-line py-4 pr-4 md:border-r md:last:border-r-0 md:[&:not(:first-child)]:pl-4">
                    <dt className="text-rm-mute">{k}</dt>
                    <dd className="font-semibold text-rm-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <Link href={`/preview/publications/${featured.slug}`} className="inline-flex min-h-12 w-fit items-center gap-2 rounded-[4px] bg-rm-navy px-5 font-semibold text-white hover:bg-rm-ink">
                Open the report page <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="all-title" className="bg-white py-20">
          <div className={`${wrap} grid gap-10`}>
            <h2 id="all-title" className="font-rm-display text-rm-3xl font-semibold text-rm-navy">Research briefs</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
              {rest.map((p) => (
                <li key={p.slug}>
                  <Link href={`/preview/publications/${p.slug}`} className="group grid gap-4">
                    <ReportCover title={p.title} kind={p.kind} cover={p.cover} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                    <div className="grid gap-1">
                      <span className="text-rm-sm text-rm-mute">{p.kind}</span>
                      <span className="font-rm-display text-rm-lg font-semibold leading-snug text-rm-navy group-hover:underline group-hover:underline-offset-4">{p.title}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ContactBand title="Need the full report or the dataset?" />
      </main>
      <SiteFooter />
    </>
  )
}
