import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Logo, Rules } from '@/components/preview/brand'
import { wrap } from '@/components/preview/sections'

export const metadata: Metadata = { title: 'All previews' }

const DIRECTIONS = [
  {
    letter: '3',
    href: '/preview/r3',
    name: 'Round 3: full site',
    thesis: 'Bright blue kept as the hero colour; editorial, photograph-led pages for the whole site.',
    signature: 'Headline with field photographs set into the type, a statement that fills in as you scroll, pinned sector chapters.',
    mood: 'Bricolage Grotesque, Geist and Instrument Serif. Field photographs are licensed stand-ins until RMCL supplies its own.',
  },
  {
    letter: 'D',
    href: '/preview/results-chain',
    name: 'Results Chain',
    thesis: 'RMCL’s services laid along the stages of a programme every donor knows: plan, deliver, track, learn.',
    signature: 'An interactive results chain in the first screen; each stage opens its services and a real case study.',
    mood: 'Light paper, navy type, the logo’s three sky rules as the only ornament.',
  },
  {
    letter: 'E',
    href: '/preview/two-desks',
    name: 'Two Desks',
    thesis: 'One firm with two homes. Dhaka and Nairobi get equal weight from the first screen.',
    signature: 'Live local time for each office over a quiet contour field (Kokonut topo background).',
    mood: 'Committed navy hero and people section, white content between.',
  },
  {
    letter: 'F',
    href: '/preview/register',
    name: 'Assignment Register',
    thesis: 'The homepage is the proof: a searchable register of assignments, filterable by sector.',
    signature: 'A filter-and-search table with shareable URLs, the tool a procurement officer actually needs.',
    mood: 'Report-table precision, tabular figures, minimal colour.',
  },
  {
    letter: 'A',
    href: '/preview/publications',
    name: 'Evidence Report: publications',
    thesis: 'Direction A, kept for what it does best: the report library and the report reading page.',
    signature: 'Study-profile strip, real report covers (typeset covers where none exist), a scroll index rail.',
    mood: 'Source Serif for reading, Barlow for structure. Pairs with any of D, E or F.',
  },
]

export default function PreviewIndex() {
  return (
    <main id="main" className="min-h-screen py-14">
      <div className={`${wrap} grid gap-10`}>
        <Logo href="/preview" className="h-10 w-auto" />
        <div className="grid gap-4">
          <h1 className="font-rm-display text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1] text-rm-navy">RMCL redesign previews</h1>
          <p className="max-w-[62ch] text-rm-lg text-rm-mute">
            Working pages in the real Next.js app, built from RMCL’s own content. All keep the logo and the three brand
            blues. Pick a homepage direction (D, E or F); the publications pages (A) work with any of them.
          </p>
          <Rules className="mt-4" />
        </div>
        <ul className="grid gap-0 border-t border-rm-navy">
          {DIRECTIONS.map((d) => (
            <li key={d.href} className="border-b border-rm-line">
              <Link href={d.href} className="group grid gap-4 py-8 md:grid-cols-[4rem_1fr_1.2fr_auto] md:items-start md:gap-8">
                <span className="font-rm-display text-rm-4xl font-bold leading-none text-rm-mid">{d.letter}</span>
                <span className="grid gap-2">
                  <span className="font-rm-display text-rm-2xl font-semibold leading-tight text-rm-navy group-hover:underline group-hover:underline-offset-4">{d.name}</span>
                  <span className="text-rm-base text-rm-ink">{d.thesis}</span>
                </span>
                <span className="grid gap-2 text-rm-sm text-rm-mute">
                  <span><strong className="font-semibold text-rm-ink">Signature:</strong> {d.signature}</span>
                  <span><strong className="font-semibold text-rm-ink">Look:</strong> {d.mood}</span>
                </span>
                <ArrowRight className="hidden h-6 w-6 text-rm-mid transition-transform group-hover:translate-x-1 md:block" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-rm-sm text-rm-mute">
          Previews are hidden from search engines. The current site is unchanged at <Link href="/" className="rm-link">/</Link>.
        </p>
      </div>
    </main>
  )
}
