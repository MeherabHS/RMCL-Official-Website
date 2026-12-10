'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Pause, Play } from 'lucide-react'
import { partners } from '@/lib/partners-data'

/** Client logos at one visual height, scrolling slowly. Hover or the button pauses them. */
export default function PartnerMarquee() {
  const [paused, setPaused] = useState(false)

  return (
    <div className="r2-marquee-wrap relative" data-paused={paused}>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="r2-marquee flex w-max items-center gap-14 py-2">
          {[...partners, ...partners].map((p, i) => (
            <li key={`${p.name}-${i}`} aria-hidden={i >= partners.length} className="flex h-16 w-28 shrink-0 items-center justify-center">
              <Image
                src={p.logo}
                alt={i >= partners.length ? '' : p.alt}
                width={112}
                height={64}
                className="max-h-16 w-auto max-w-28 object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-pressed={paused}
        aria-label={paused ? 'Play partner logos' : 'Pause partner logos'}
        className="absolute -right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-500 shadow-[0_2px_10px_rgba(11,35,80,0.12)] transition-colors hover:text-[#1E90FF]"
      >
        {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
      </button>
    </div>
  )
}
