import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { getInsightPosts } from '@/lib/cms-data'
import { isPlaceholderImage } from '@/components/preview3/photos'
import Link from '@/components/preview3/r3-link'
import { Accent, CloseCta, PageHero, Section } from '@/components/preview3/ui'
import { P } from '@/components/preview3/photos'
import { formatDate, insightItems } from '@/components/preview3/pages/insights/content'

export const metadata: Metadata = r3Meta(
  '/insights',
  'Research Insights & Evaluation Findings',
  'Findings, evaluation lessons and policy notes from RMCL fieldwork and analysis in Bangladesh and East Africa.',
)
// Rendered once and kept until an admin save clears it (lib/cms-revalidate.ts), so visits cost no rendering.
export const revalidate = false

/** Insights in the round 3 style: blue hero, the latest insight featured, then a numbered reading list. */
export default async function InsightsIndex() {
  const posts = await getInsightPosts().catch(() => null)
  const items = insightItems(posts)
  const [first, ...rest] = items
  // Only a post's own uploaded image is shown; posts without one are text-led
  const firstPhoto = first && !isPlaceholderImage(first.image)

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Insights' }]}
        title={
          <>
            What the <Accent t="blue">data</Accent> told us
          </>
        }
        intro="Findings, evaluation lessons and policy notes drawn from RMCL's fieldwork, data analysis and advisory assignments."
        photo={P.officeWall}
      />

      <Section labelledBy="r3-insights-list">
        <h2 id="r3-insights-list" className="sr-only">
          All insights
        </h2>
        {items.length === 0 ? (
          <p className="text-[18px] text-[#5B6782]">No insights published yet.</p>
        ) : (
          <>
            <Link
              href={`/insights/${first.slug}`}
              className={`r3-glass r3-lift group grid overflow-hidden rounded-[24px] ${firstPhoto ? 'lg:grid-cols-[1.1fr_1fr]' : ''}`}
            >
              {firstPhoto && (
                <div className="r3-zoom-frame relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px]">
                  <Image src={first.image!} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
              )}
              <div className={`gap-10 p-8 md:p-12 ${firstPhoto ? 'flex flex-col justify-between' : 'grid lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16'}`}>
                <div>
                  <p className="r3-label text-[#0B63CE]">
                    Latest · {first.category}
                    {formatDate(first.date) && <span className="text-[#5B6782]"> · {formatDate(first.date)}</span>}
                  </p>
                  <h3 className="display mt-5 max-w-[22ch] text-[clamp(2rem,3.6vw,3.4rem)] font-bold text-[#071A3D] transition-colors group-hover:text-[#0F6FE0]">
                    {first.title}
                  </h3>
                  <p className="mt-5 max-w-[40rem] text-[18px] leading-[1.6] text-[#5B6782]">{first.summary}</p>
                </div>
                <span className="inline-flex items-center gap-3 text-[16px] font-semibold text-[#071A3D]">
                  <span className="r3-case-arrow flex h-12 w-12 items-center justify-center rounded-full bg-[#071A3D] text-white">
                    <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </span>
                  Read the insight
                </span>
              </div>
            </Link>

            {rest.length > 0 && (
              <ol className="mt-10 border-t border-[#071A3D]">
                {rest.map((it, i) => (
                  <li key={it.slug} className="border-b border-[#DBE3EF]">
                    <Link
                      href={`/insights/${it.slug}`}
                      className="r3-case group grid gap-3 py-7 md:grid-cols-[4rem_1fr_3.25rem] md:items-center md:gap-8 md:px-3"
                    >
                      <span className="text-[14px] font-medium tabular-nums text-[#5B6782]">{String(i + 2).padStart(2, '0')}</span>
                      <span>
                        <span className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0B63CE]">
                          {it.category}
                          {formatDate(it.date) && <span className="text-[#5B6782]"> · {formatDate(it.date)}</span>}
                        </span>
                        <span className="display mt-2 block text-[clamp(1.4rem,2.4vw,2.2rem)] font-semibold !leading-[1.08] text-[#071A3D] transition-colors group-hover:text-[#0F6FE0]">
                          {it.title}
                        </span>
                        <span className="mt-2 block max-w-[44rem] text-[16px] leading-[1.55] text-[#5B6782]">{it.summary}</span>
                      </span>
                      <span className="r3-case-arrow hidden h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border border-[#071A3D]/20 text-[#071A3D] group-hover:text-white md:flex">
                        <ArrowUpRight className="h-5 w-5" aria-hidden />
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </>
        )}
      </Section>

      <CloseCta />
    </>
  )
}
