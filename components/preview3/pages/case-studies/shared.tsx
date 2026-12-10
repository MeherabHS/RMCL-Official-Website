import type { ReactNode } from 'react'
import { tone, type Tone } from '@/components/preview3/ui'
import { P } from '@/components/preview3/photos'

/**
 * Real report covers, only for the assignment the report belongs to. Every other case study gets a
 * typeset cover (components/preview3/report-cover.tsx) until RMCL supplies its report cover.
 */
export const CASE_COVER: Record<string, string | undefined> = {
  'krishak-smart-card-policy-technical-assistance': P.fieldwork.src,
}

/** First segment of a sector line, e.g. "Public Health, HIV & …" → "Public Health". */
export const sectorShort = (sector: string) => sector.split(',')[0].trim()

/**
 * One report section: heading on the left (pinned on large screens), content on the right.
 * Each section carries exactly one h2.
 */
export function ReportSection({
  id,
  index,
  title,
  t = 'white',
  children,
}: {
  id: string
  index: string
  title: ReactNode
  t?: Tone
  children: ReactNode
}) {
  const c = tone(t)
  return (
    <section aria-labelledby={id} className={`${c.bg} ${c.text} py-12 md:py-16`}>
      <div className="r3-wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div>
          <div className="lg:sticky lg:top-28">
            <p className={`r3-label mb-5 tabular-nums ${c.label}`}>{index}</p>
            <h2 id={id} className="display text-[clamp(2.1rem,4.2vw,3.8rem)] font-bold">
              {title}
            </h2>
          </div>
        </div>
        <div>{children}</div>
      </div>
    </section>
  )
}
