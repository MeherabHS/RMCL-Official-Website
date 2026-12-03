'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from './brand'

type NavLink = { label: string; href: string }

/**
 * Plain top bar (no floating pill, no glass). Sticky, full width.
 * `tone="navy"` for pages whose first screen is navy.
 */
export default function SiteHeader({
  links,
  cta,
  tone = 'light',
}: {
  links: NavLink[]
  cta: NavLink
  tone?: 'light' | 'navy'
}) {
  const [open, setOpen] = useState(false)
  const navy = tone === 'navy'

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      id="top"
      className={`sticky top-0 z-40 border-b ${navy ? 'border-rm-navy-line bg-rm-navy text-white' : 'border-rm-line bg-rm-paper text-rm-ink'}`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-6 px-[max(20px,env(safe-area-inset-left))]">
        <Logo tone={navy ? 'white' : 'color'} className="h-9 w-auto sm:h-10" />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-[0.98rem] font-medium underline-offset-[6px] hover:underline ${navy ? 'text-rm-on-navy hover:text-white' : 'text-rm-ink hover:text-rm-navy'}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href={cta.href}
            className={`hidden rounded-[4px] px-4 py-2.5 text-[0.95rem] font-semibold transition-colors duration-150 sm:inline-flex ${navy ? 'bg-rm-sky text-rm-deep hover:bg-white' : 'bg-rm-navy text-white hover:bg-rm-ink'}`}
          >
            {cta.label}
          </Link>
          <button
            type="button"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[4px] border lg:hidden ${navy ? 'border-rm-navy-line' : 'border-rm-line'}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className={`border-t px-[max(20px,env(safe-area-inset-left))] pb-6 pt-2 lg:hidden ${navy ? 'border-rm-navy-line' : 'border-rm-line'}`}
        >
          <ul className="grid">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-12 items-center border-b font-rm-display text-rm-xl font-semibold ${navy ? 'border-rm-navy-line' : 'border-rm-line'}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={cta.href}
            onClick={() => setOpen(false)}
            className={`mt-5 flex min-h-12 items-center justify-center rounded-[4px] font-semibold ${navy ? 'bg-rm-sky text-rm-deep' : 'bg-rm-navy text-white'}`}
          >
            {cta.label}
          </Link>
        </nav>
      )}
    </header>
  )
}
