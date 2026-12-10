/**
 * Round 3 insight article: hero, body, related services and "More insights". Data in, markup out,
 * so the public page and the admin editor's live preview render exactly the same thing.
 */
import { Fragment, type ReactNode } from 'react'
import Image from 'next/image'
import { ArrowUpRight, FileDown } from 'lucide-react'
import Link from '@/components/preview3/r3-link'
import { CloseCta, PageHero, Section } from '@/components/preview3/ui'
import type { Photo } from '@/components/preview3/photos'
import { inline, parseMarkdown, type Block, type InsightItem } from './content'
import ReportCover from '@/components/preview3/report-cover'
import { factRows, type StudyFacts } from './study-facts'
import { safeHref } from '@/lib/insight-format'
import type { Insight } from '@/types'

function H2({ children }: { children: ReactNode }) {
  return <h2 className="display mt-16 text-[clamp(1.8rem,3vw,2.6rem)] font-bold !leading-[1.08] text-[#071A3D] first:mt-0">{children}</h2>
}

function Para({ children, lead = false }: { children: ReactNode; lead?: boolean }) {
  return (
    <p className={lead ? 'mt-6 text-[clamp(1.2rem,1.7vw,1.45rem)] leading-[1.55] text-[#071A3D]' : 'mt-6 text-[18px] leading-[1.8] text-[#3C4862]'}>
      {children}
    </p>
  )
}

function Numbered({ items }: { items: ReactNode[] }) {
  return (
    <ol className="mt-8 border-t border-[#071A3D]/80">
      {items.map((it, i) => (
        <li key={i} className="grid grid-cols-[2.75rem_1fr] gap-3 border-b border-[#DBE3EF] py-5 text-[18px] leading-[1.6] text-[#071A3D]">
          <span className="pt-0.5 text-[14px] font-semibold tabular-nums text-[#0B63CE]">{String(i + 1).padStart(2, '0')}</span>
          <span>{it}</span>
        </li>
      ))}
    </ol>
  )
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-6 grid gap-3">
      {items.map((it, i) => (
        <li key={i} className="flex gap-4 text-[18px] leading-[1.7] text-[#3C4862]">
          <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E90FF]" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  )
}

export function CmsBody({ blocks }: { blocks: Block[] }) {
  const firstP = blocks.findIndex((b) => b.type === 'p')
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h1':
          case 'h2':
            return <H2 key={i}>{inline(b.text)}</H2>
          case 'h3':
            return (
              <h3 key={i} className="display mt-10 text-[clamp(1.35rem,2vw,1.7rem)] font-semibold !leading-[1.15] text-[#071A3D]">
                {inline(b.text)}
              </h3>
            )
          case 'p':
            return (
              <Para key={i} lead={i === firstP}>
                {inline(b.text)}
              </Para>
            )
          case 'ul':
            return <Bullets key={i} items={b.items.map((t) => inline(t))} />
          case 'ol':
            return <Numbered key={i} items={b.items.map((t) => inline(t))} />
          case 'blockquote':
            return (
              <blockquote key={i} className="display my-12 border-l-4 border-[#1E90FF] pl-6 text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold !leading-[1.2] text-[#071A3D]">
                {inline(b.text)}
              </blockquote>
            )
          case 'hr':
            return <hr key={i} className="my-12 border-[#DBE3EF]" />
          case 'img':
            if (!b.src.startsWith('/') || !safeHref(b.src)) return null
            return (
              <figure key={i} className="mt-10">
                {/* unoptimized: CMS uploads land in public/ after the build */}
                <Image src={b.src} alt={b.alt} width={1200} height={750} unoptimized className="h-auto w-full rounded-[18px] bg-[#DBE3EF]" />
                {b.alt && <figcaption className="mt-3 text-[15px] leading-[1.5] text-[#5B6782]">{b.alt}</figcaption>}
              </figure>
            )
          case 'table': {
            const [head, ...rows] = b.rows
            if (!head) return null
            return (
              <div key={i} className="mt-10 overflow-x-auto">
                <table className="w-full border-t border-[#071A3D] text-left text-[16px]">
                  <thead>
                    <tr>
                      {head.map((c, k) => (
                        <th key={k} scope="col" className="border-b border-[#071A3D]/80 py-4 pr-6 text-[13px] font-semibold uppercase tracking-[0.1em] text-[#0B63CE]">
                          {inline(c)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, ri) => (
                      <tr key={ri} className="border-b border-[#DBE3EF]">
                        {head.map((_, ci) => (
                          <td key={ci} className="py-4 pr-6 align-top leading-[1.55] text-[#3C4862] first:font-semibold first:text-[#071A3D]">
                            {inline(r[ci] ?? '')}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }
          case 'file': {
            const href = safeHref(b.href)
            if (!href) return null
            return (
              <a key={i} href={href} download className="r3-glass r3-lift group mt-8 flex items-center gap-5 rounded-[18px] p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1E90FF] text-white">
                  <FileDown className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-semibold text-[#071A3D] group-hover:text-[#0F6FE0]">{b.label}</span>
                  <span className="block text-[14px] text-[#5B6782]">PDF document</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#071A3D] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
            )
          }
        }
      })}
    </>
  )
}

export type R3InsightArticleProps = {
  slug: string
  title: string
  summary: string
  label: string
  photo: Photo
  /** The post's report cover (CMS image): shown whole as a portrait report in the hero, instead of `photo` */
  cover?: string | null
  /** "Study at a glance" facts (./study-facts.ts), shown above the body */
  facts?: StudyFacts
  /** CMS body (Markdown subset); omit for static insights */
  content?: string
  staticInsight?: Insight
  services: { title: string; href: string }[]
  more: InsightItem[]
}

export function R3InsightArticle({ title, summary, label, photo, cover, facts, content, staticInsight: st, services, more }: R3InsightArticleProps) {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Our work', href: '/case-studies' }, { label: title }]}
        label={label}
        title={<span className="block max-w-[22ch] text-[clamp(2.1rem,4.2vw,4rem)]">{title}</span>}
        intro={summary}
        // A report cover is portrait and mostly text: shown whole as a document, never cropped like a photo
        photo={cover ? undefined : photo}
        aside={
          cover ? (
            <div className="mx-auto w-full max-w-[300px] lg:mr-0">
              <ReportCover title={facts?.report ?? title} kind="Report" cover={cover} sizes="300px" priority />
            </div>
          ) : undefined
        }
      />

      <Section>
        <div className="grid gap-16 lg:grid-cols-[minmax(0,46rem)_1fr] lg:gap-20">
          <article>
            {facts && (
              <div className="r3-glass rounded-[20px] p-7 md:p-9">
                <h2 className="r3-label text-[#0B63CE]">Study at a glance</h2>
                <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-[11rem_1fr]">
                  {factRows(facts).map(([k, v]) => (
                    <Fragment key={k}>
                      <dt className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#5B6782] sm:pt-1">{k}</dt>
                      <dd className="text-[17px] leading-[1.5] text-[#071A3D]">{v}</dd>
                    </Fragment>
                  ))}
                </dl>
              </div>
            )}
            {content !== undefined ? (
              <CmsBody blocks={parseMarkdown(content)} />
            ) : st ? (
              <>
                <H2>Overview</H2>
                <Para lead>{st.overview}</Para>
                <H2>Key findings</H2>
                <Numbered items={st.findings} />
                <H2>Implications</H2>
                <Numbered items={st.implications} />
                <div className="r3-glass mt-16 rounded-[20px] p-7 md:p-9">
                  <h2 className="r3-label text-[#0B63CE]">Methodology</h2>
                  <p className="mt-4 text-[17px] leading-[1.75] text-[#3C4862]">{st.methodology}</p>
                </div>
              </>
            ) : null}
          </article>

          <aside aria-labelledby="r3-related-services" className="lg:pt-2">
            <div className="lg:sticky lg:top-28">
              <h2 id="r3-related-services" className="r3-label text-[#5B6782]">
                Related services
              </h2>
              <ul className="mt-5 border-t border-[#071A3D]">
                {services.map((s) => (
                  <li key={s.href} className="border-b border-[#DBE3EF]">
                    <Link href={s.href} className="group flex min-h-14 items-center justify-between gap-4 py-4 text-[16px] font-semibold text-[#071A3D] hover:text-[#0F6FE0]">
                      {s.title}
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/case-studies" className="r3-link mt-8 inline-flex min-h-11 items-center text-[15px] font-semibold text-[#0B63CE]">
                All our work
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      {more.length > 0 && (
        <Section t="paper" labelledBy="r3-more-insights">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="r3-more-insights" className="display text-[clamp(2.2rem,4.6vw,4rem)] font-bold text-[#071A3D]">
              More reports
            </h2>
            <Link href="/case-studies" className="r3-link inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold text-[#071A3D]">
              All our work <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {more.map((it) => (
              <li key={it.slug}>
                <Link href={`/insights/${it.slug}`} className="r3-glass r3-lift group flex h-full flex-col rounded-[20px] p-7">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0B63CE]">{it.category}</span>
                  <span className="display mt-4 text-[clamp(1.4rem,2vw,1.8rem)] font-semibold !leading-[1.1] text-[#071A3D] group-hover:text-[#0F6FE0]">{it.title}</span>
                  <span className="mt-3 flex-1 text-[15.5px] leading-[1.55] text-[#5B6782]">{it.summary}</span>
                  <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-[#071A3D]">
                    Read the report <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <CloseCta />
    </>
  )
}
