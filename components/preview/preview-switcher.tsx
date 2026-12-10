'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const PREVIEWS = [
  { href: '/preview/r3', label: 'Round 3 · Home' },
  { href: '/preview/home', label: 'Round 2 · Home' },
  { href: '/preview/results-chain', label: 'D · Results Chain' },
  { href: '/preview/two-desks', label: 'E · Two Desks' },
  { href: '/preview/register', label: 'F · Register' },
  { href: '/preview/publications', label: 'A · Publications' },
]

/** Small floating bar to move between previews. Not part of any design. */
export default function PreviewSwitcher() {
  const pathname = usePathname()
  if (pathname === '/preview') return null
  return (
    <nav
      aria-label="Design previews"
      className="fixed bottom-[max(12px,env(safe-area-inset-bottom))] left-1/2 z-50 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-md border border-rm-line bg-white/95 p-1 text-rm-xs shadow-[0_8px_24px_rgba(11,26,58,0.18)]"
    >
      <Link href="/preview" className="whitespace-nowrap rounded px-2.5 py-1.5 font-semibold text-rm-mute hover:bg-rm-mist">
        All previews
      </Link>
      {PREVIEWS.map((p) => {
        const active = pathname?.startsWith(p.href)
        return (
          <Link
            key={p.href}
            href={p.href}
            aria-current={active ? 'page' : undefined}
            className={`whitespace-nowrap rounded px-2.5 py-1.5 font-medium ${active ? 'bg-rm-navy text-white' : 'text-rm-ink hover:bg-rm-mist'}`}
          >
            {p.label}
          </Link>
        )
      })}
    </nav>
  )
}
