'use client'

import Link from 'next/link'
import { useMemo } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Search, ArrowUpRight } from 'lucide-react'
import { AnimatedBackground } from '@/components/motion-primitives/animated-background'
import type { Assignment } from '@/lib/preview-content'

/**
 * Signature of direction F: the experience register.
 * Filter state lives in the URL (?sector=&q=) so a filtered view can be shared or bookmarked.
 */
export default function Register({ items }: { items: Assignment[] }) {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const sector = params.get('sector') ?? 'All'
  const q = params.get('q') ?? ''

  const sectors = useMemo(() => {
    const counts = new Map<string, number>()
    items.forEach((a) => counts.set(a.sector, (counts.get(a.sector) ?? 0) + 1))
    return [['All', items.length] as const, ...[...counts.entries()].sort((a, b) => b[1] - a[1])]
  }, [items])

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return items.filter(
      (a) =>
        (sector === 'All' || a.sector === sector) &&
        (!needle || [a.title, a.client, a.type, a.place].some((f) => f.toLowerCase().includes(needle))),
    )
  }, [items, sector, q])

  const update = (next: { sector?: string; q?: string }) => {
    const sp = new URLSearchParams(params.toString())
    if (next.sector !== undefined) next.sector === 'All' ? sp.delete('sector') : sp.set('sector', next.sector)
    if (next.q !== undefined) next.q ? sp.set('q', next.q) : sp.delete('q')
    const qs = sp.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_320px] lg:items-center">
        <div role="group" aria-label="Filter by sector" className="flex flex-wrap gap-1.5">
          <AnimatedBackground
            defaultValue={sector}
            className="rounded-[4px] bg-rm-navy"
            transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
            onValueChange={(id) => id && update({ sector: id })}
          >
            {sectors.map(([name, n]) => (
              <button
                key={name}
                data-id={name}
                type="button"
                aria-pressed={sector === name}
                className={`min-h-11 rounded-[4px] border px-3.5 text-rm-sm font-medium transition-colors duration-150 ${sector === name ? 'border-rm-navy text-white' : 'border-rm-line bg-white text-rm-ink hover:border-rm-mid'}`}
              >
                {name} <span className={`tnum ml-1 ${sector === name ? 'text-rm-on-navy' : 'text-rm-mute'}`}>{n}</span>
              </button>
            ))}
          </AnimatedBackground>
        </div>
        <label className="relative block">
          <span className="sr-only">Search assignments</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rm-mute" aria-hidden />
          <input
            type="search"
            name="q"
            autoComplete="off"
            spellCheck={false}
            defaultValue={q}
            placeholder="Client, method or place…"
            onChange={(e) => update({ q: e.target.value })}
            className="h-11 w-full rounded-[4px] border border-rm-line bg-white pl-9 pr-3 text-rm-base text-rm-ink placeholder:text-rm-soft focus:border-rm-mid"
          />
        </label>
      </div>

      <p className="text-rm-sm text-rm-mute" aria-live="polite">
        Showing <span className="tnum font-semibold text-rm-ink">{rows.length}</span> of <span className="tnum">{items.length}</span> assignments
      </p>

      <div className="overflow-x-auto border-t-2 border-rm-navy">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-rm-line text-rm-sm text-rm-mute">
              <th scope="col" className="py-3 pr-6 font-medium">Assignment</th>
              <th scope="col" className="py-3 pr-6 font-medium">Client</th>
              <th scope="col" className="py-3 pr-6 font-medium">Type</th>
              <th scope="col" className="py-3 pr-6 font-medium">Where</th>
              <th scope="col" className="py-3 font-medium text-right">Year</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.title} className="group border-b border-rm-line align-top transition-colors hover:bg-white">
                <th scope="row" className="py-4 pr-6 font-normal">
                  {a.href ? (
                    <Link href={a.href} className="inline-flex items-start gap-1.5 font-rm-display text-rm-lg font-semibold leading-snug text-rm-navy hover:underline hover:underline-offset-4">
                      {a.title} <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-rm-mid" aria-hidden />
                    </Link>
                  ) : (
                    <span className="font-rm-display text-rm-lg font-semibold leading-snug text-rm-navy">
                      {a.title}
                      {a.source === 'public-post' && <sup className="ml-0.5 text-rm-mid" title="From RMCL's public posts, to be confirmed">†</sup>}
                    </span>
                  )}
                  <span className="mt-1 block text-rm-sm text-rm-mute">{a.sector}</span>
                </th>
                <td className="py-4 pr-6 text-rm-sm text-rm-ink">{a.client}</td>
                <td className="py-4 pr-6 text-rm-sm text-rm-ink">{a.type}</td>
                <td className="py-4 pr-6 text-rm-sm text-rm-ink">{a.place}</td>
                <td className="tnum py-4 text-right text-rm-sm text-rm-ink">{a.year || '—'}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="py-10 text-rm-base text-rm-mute">
                  No assignments match. <button type="button" className="rm-link font-semibold" onClick={() => update({ sector: 'All', q: '' })}>Clear the filters</button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-rm-xs text-rm-mute">† From RMCL&rsquo;s public website and LinkedIn posts, to be confirmed. Linked rows have a full case study.</p>
    </div>
  )
}
