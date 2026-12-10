import Link from '@/components/preview3/r3-link'
import ReportCover from '@/components/preview3/report-cover'
import type { WorkItem } from './shared'

/** "Our work" cover grid: case studies and reports together (workItems). Data in, markup out. */
export function WorkGrid({ items }: { items: WorkItem[] }) {
  return (
      <section aria-labelledby="all-title" className="py-16">
        <div className="r3-wrap grid gap-10">
          <h2 id="all-title" className="display text-[clamp(1.8rem,3vw,2.4rem)] font-semibold text-[#112755]">
            More assignments and reports
          </h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
            {items.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="r3-glass r3-lift group grid h-full grid-cols-1 content-start gap-4 rounded-[20px] p-3 pb-5">
                  <ReportCover
                    title={c.title}
                    kind={c.kind}
                    cover={c.cover}
                    sizes="(min-width: 1024px) 280px, 45vw"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                  <div className="grid gap-1 px-2">
                    <span className="text-[15px] text-[#4D5B75]">{c.type}</span>
                    <span lang="en" className="display hyphens-auto break-words text-[1.1rem] font-semibold !leading-snug text-[#112755] group-hover:underline group-hover:underline-offset-4 sm:text-[1.2rem]">
                      {c.title}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
  )
}
