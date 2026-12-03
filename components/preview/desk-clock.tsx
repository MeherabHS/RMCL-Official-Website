'use client'

import { useEffect, useState } from 'react'
import { SlidingNumber } from '@/components/motion-primitives/sliding-number'

function partsIn(tz: string) {
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', weekday: 'long', hour12: false })
  const p = Object.fromEntries(f.formatToParts(new Date()).map((x) => [x.type, x.value]))
  return { h: Number(p.hour) % 24, m: Number(p.minute), day: p.weekday as string }
}

/** Live local time for an office. Renders a neutral placeholder until mounted (no hydration mismatch). */
export default function DeskClock({ tz, utc }: { tz: string; utc: string }) {
  const [t, setT] = useState<ReturnType<typeof partsIn> | null>(null)

  useEffect(() => {
    setT(partsIn(tz))
    const id = window.setInterval(() => setT(partsIn(tz)), 15_000)
    return () => window.clearInterval(id)
  }, [tz])

  return (
    <div className="flex items-baseline gap-3 text-rm-on-navy">
      <div role="img" className="tnum inline-flex items-center font-rm-display text-rm-3xl font-semibold leading-none text-white" aria-label={t ? `Local time ${String(t.h).padStart(2, '0')}:${String(t.m).padStart(2, '0')}` : 'Local time'}>
        {t ? (
          <>
            <SlidingNumber value={t.h} padStart />
            <span className="px-0.5">:</span>
            <SlidingNumber value={t.m} padStart />
          </>
        ) : (
          <span aria-hidden>--:--</span>
        )}
      </div>
      <span className="text-rm-sm">{t ? t.day : ''} · {utc}</span>
    </div>
  )
}
