import { ArrowUpRight } from 'lucide-react'
import ReportCover from '@/components/preview3/report-cover'
import { isPlaceholderImage } from '@/components/preview3/photos'
import Link from '@/components/preview3/r3-link'
import { Section } from '@/components/preview3/ui'
import { formatDate, type InsightItem } from './content'

/**
 * The insights list: the latest post featured, then a numbered reading list. A post's uploaded image is its
 * report cover, shown whole as a document; posts without one are text-led. Data in, markup out (like
 * R3InsightArticle), so the page and tests can render it from any list of items.
 */
export function InsightsListing({ items }: { items: InsightItem[] }) {
  const [first, ...rest] = items
  const hasCover = (it?: { image?: string | null }) => Boolean(it && !isPlaceholderImage(it.image))
  const firstCover = hasCover(first)

  return (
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
            className={`r3-glass r3-lift group grid overflow-hidden rounded-[24px] ${firstCover ? 'lg:grid-cols-[0.8fr_1.2fr]' : ''}`}
          >
            {firstCover && (
              <div className="flex items-center justify-center bg-[#EEF3F9] p-8 md:p-12">
                <ReportCover title={first.title} kind={first.category} cover={first.image} className="w-full max-w-[260px]" sizes="260px" priority />
              </div>
            )}
            <div className={`gap-10 p-8 md:p-12 ${firstCover ? 'flex flex-col justify-between' : 'grid lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16'}`}>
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
                    <span className="flex items-start gap-5 md:gap-7">
                      {hasCover(it) && (
                        <ReportCover title={it.title} kind={it.category} cover={it.image} className="w-16 shrink-0 md:w-[5.5rem]" sizes="88px" />
                      )}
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
  )
}
