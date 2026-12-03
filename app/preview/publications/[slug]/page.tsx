import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import SiteHeader from '@/components/preview/site-header'
import SiteFooter from '@/components/preview/site-footer'
import ReportCover from '@/components/preview/report-cover'
import ScrollIndex from '@/components/kokonutui/scroll-index'
import { Rules } from '@/components/preview/brand'
import { wrap, ContactBand } from '@/components/preview/sections'
import { publications, insights } from '@/lib/preview-content'

type Params = { slug: string }

export function generateStaticParams() {
  return publications.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const pub = publications.find((p) => p.slug === slug)
  return { title: pub ? `A · ${pub.title}` : 'A · Publication' }
}

const NAV = [
  { label: 'Home (D)', href: '/preview/results-chain' },
  { label: 'Publications', href: '/preview/publications' },
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Team', href: '/team' },
]

export default async function PublicationPreview({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const pub = publications.find((p) => p.slug === slug)
  if (!pub) notFound()
  const body = pub.insight ? insights.find((i) => i.slug === pub.insight) : undefined

  const profile = [
    ['Type', pub.kind],
    ['Commissioned by', pub.client],
    ['With', pub.partner],
    ['Coverage', pub.place],
    ['Published', pub.date],
  ].filter(([, v]) => v)

  return (
    <>
      <SiteHeader links={NAV} cta={{ label: 'Request capability statement', href: '/contact' }} />
      <main id="main">
        <article>
          <header className="border-b border-rm-line pb-14 pt-12 md:pt-16">
            <div className={`${wrap} grid gap-12 md:grid-cols-[1fr_minmax(0,300px)] md:gap-16`}>
              <div className="grid content-start gap-6">
                <Link href="/preview/publications" className="rm-link inline-flex w-fit items-center gap-1.5 text-rm-sm font-semibold">
                  <ArrowLeft className="h-4 w-4" aria-hidden /> All publications
                </Link>
                <h1 className="max-w-[22ch] font-rm-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.01em] text-rm-navy">{pub.title}</h1>
                <p className="max-w-[60ch] font-rm-serif text-[1.2rem] leading-[1.65] text-rm-ink">{body ? body.summary : pub.blurb}</p>
                {/* The study profile: the signature of direction A */}
                <dl className="grid grid-cols-2 border-y border-rm-line text-rm-sm sm:grid-cols-3 lg:grid-cols-5">
                  {profile.map(([k, v]) => (
                    <div key={k} className="grid gap-1 py-4 pr-4">
                      <dt className="text-rm-mute">{k}</dt>
                      <dd className="font-semibold text-rm-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <ReportCover title={pub.title} kind={pub.kind} cover={pub.cover} className="w-full max-w-[300px] justify-self-start md:justify-self-end" />
            </div>
          </header>

          <div className={`${wrap} py-16`}>
            {body ? (
              <ScrollIndex scroller="window" selector="h2">
                <div className="mx-auto grid max-w-[68ch] gap-12 font-rm-serif text-[1.13rem] leading-[1.75] text-rm-ink">
                  <section className="grid gap-4">
                    <h2 className="font-rm-display text-rm-2xl font-semibold text-rm-navy">Overview</h2>
                    <p>{body.overview}</p>
                  </section>
                  <section className="grid gap-4">
                    <h2 className="font-rm-display text-rm-2xl font-semibold text-rm-navy">Key findings</h2>
                    <ol className="grid gap-4">
                      {body.findings.map((f, i) => (
                        <li key={f} className="grid grid-cols-[2.25rem_1fr] gap-2">
                          <span className="tnum font-rm-display font-semibold text-rm-mid">{i + 1}.</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ol>
                  </section>
                  <section className="grid gap-4">
                    <h2 className="font-rm-display text-rm-2xl font-semibold text-rm-navy">Implications for policy and programmes</h2>
                    <ul className="grid gap-3 border-l-0">
                      {body.implications.map((f) => (
                        <li key={f} className="border-t border-rm-line pt-3">{f}</li>
                      ))}
                    </ul>
                  </section>
                  <section className="grid gap-4 bg-rm-mist p-6 font-rm-sans text-rm-base leading-relaxed">
                    <h2 className="font-rm-display text-rm-xl font-semibold text-rm-navy">Methodology</h2>
                    <p>{body.methodology}</p>
                  </section>
                  <Rules />
                </div>
              </ScrollIndex>
            ) : (
              <div className="mx-auto grid max-w-[68ch] gap-4 font-rm-serif text-[1.13rem] leading-[1.75]">
                <p>The executive summary and the full report will be published here once RMCL and the client approve their release.</p>
                <Rules className="mt-6" />
              </div>
            )}
          </div>
        </article>
        <ContactBand title="Need the full report or the dataset?" />
      </main>
      <SiteFooter />
    </>
  )
}
