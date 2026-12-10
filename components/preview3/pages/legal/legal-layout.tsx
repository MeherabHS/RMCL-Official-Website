import type { ReactNode } from 'react'
import Link from '@/components/preview3/r3-link'
import { PageHero } from '@/components/preview3/ui'
import { P } from '@/components/preview3/photos'

/**
 * Long-form legal page: blue hero, sticky contents list on large screens, text at reading width.
 * The body markup comes from the live page with its classNames stripped, so these descendant
 * styles set the type.
 */
export function LegalLayout({
  title,
  intro,
  updated,
  toc,
  note,
  children,
  related,
}: {
  title: string
  intro: string
  updated: string
  toc: { id: string; title: string }[]
  note: ReactNode
  children: ReactNode
  related: { label: string; href: string }[]
}) {
  return (
    <>
      <PageHero crumbs={[{ label: 'Home', href: '/' }, { label: title }]} label="Legal" title={title} intro={intro} photo={P.officeValues}>
        <p className="text-[15px] font-medium text-[#071A3D]">Last updated: {updated}</p>
      </PageHero>

      <section className="r3-aurora py-12 md:py-16">
        <div className="r3-wrap grid gap-14 lg:grid-cols-[17rem_1fr] lg:gap-20">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-28">
              <p className="r3-label mb-5 text-[#0B63CE]">On this page</p>
              <ol className="grid border-l border-[#DBE3EF]">
                {toc.map((t, i) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className="-ml-px flex min-h-11 items-center gap-3 border-l-2 border-transparent py-1.5 pl-4 text-[14.5px] leading-snug text-[#5B6782] transition-colors hover:border-[#1E90FF] hover:text-[#071A3D]"
                    >
                      <span className="tabular-nums text-[#1E90FF]">{String(i + 1).padStart(2, '0')}</span>
                      {t.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article lang="en" className="max-w-[44rem]">
            <div className="border-b border-[#DBE3EF] pb-10 text-[clamp(1.1rem,1.5vw,1.3rem)] leading-[1.6] text-[#071A3D] [&_p]:m-0">{note}</div>
            <div
              className={[
                'legal-body [counter-reset:legal]',
                '[&_section]:scroll-mt-28 [&_section]:border-b [&_section]:border-[#DBE3EF] [&_section]:py-12',
                '[&_h2]:font-[family-name:var(--f-display)] [&_h2]:tracking-[-0.03em] [&_h2]:mb-5 [&_h2]:text-[clamp(1.6rem,2.6vw,2.3rem)] [&_h2]:font-bold [&_h2]:!leading-[1.08] [&_h2]:text-[#071A3D]',
                "[&_h2]:before:mb-3 [&_h2]:before:block [&_h2]:before:font-[family-name:var(--f-text)] [&_h2]:before:text-[14px] [&_h2]:before:font-medium [&_h2]:before:tracking-normal [&_h2]:before:text-[#1E90FF] [&_h2]:before:content-[counter(legal,decimal-leading-zero)] [&_h2]:[counter-increment:legal]",
                '[&_p]:mb-4 [&_p]:text-[17px] [&_p]:leading-[1.75] [&_p]:text-[#3D4A63]',
                '[&_ul]:mb-4 [&_ul]:grid [&_ul]:gap-2 [&_ul]:pl-0',
                '[&_li]:relative [&_li]:pl-6 [&_li]:text-[17px] [&_li]:leading-[1.65] [&_li]:text-[#3D4A63]',
                "[&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.7em] [&_li]:before:h-1.5 [&_li]:before:w-1.5 [&_li]:before:rounded-full [&_li]:before:bg-[#1E90FF] [&_li]:before:content-['']",
                '[&_a]:font-medium [&_a]:text-[#0F6FE0] [&_a]:underline [&_a]:decoration-[#1E90FF]/40 [&_a]:underline-offset-4 hover:[&_a]:decoration-[#0F6FE0]',
                '[&_strong]:font-semibold [&_strong]:text-[#071A3D]',
                '[&_address]:mt-2 [&_address]:rounded-[18px] [&_address]:bg-white/70 [&_address]:p-7 [&_address]:not-italic',
                '[&_address_p]:mb-1',
              ].join(' ')}
            >
              {children}
            </div>
            <nav aria-label="Related pages" className="mt-12 flex flex-wrap gap-x-8 gap-y-2">
              {related.map((r) => (
                <Link key={r.href} href={r.href} className="r3-link inline-flex min-h-11 items-center text-[16px] font-semibold text-[#071A3D]">
                  {r.label}
                </Link>
              ))}
            </nav>
          </article>
        </div>
      </section>
    </>
  )
}
