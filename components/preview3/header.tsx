'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from './r3-link'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { CORE_SERVICES, SPECIALIST_SERVICES } from './service-links'
import { RmclGlobe } from './globe'

/** `match`: pages where the link is active (underlined). Hash links are also active while their homepage section is in view. */
const LINKS = [
  { label: 'Services', href: '/#services', match: ['/services', '/service-lines'] },
  { label: 'Sectors', href: '/#sectors', match: [] },
  { label: 'Work', href: '/case-studies', match: ['/case-studies', '/insights'] },
  { label: 'Team', href: '/team', match: ['/team'] },
]

/** Transparent over the blue hero; a white bar once the hero has scrolled away. */
export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [mobileServices, setMobileServices] = useState(false)
  const pathname = usePathname()

  // Homepage section in view (services / sectors), for the active underline
  const [section, setSection] = useState<string | null>(null)
  useEffect(() => {
    // Only used on the homepage (see current()); the observer's first report clears any stale value
    if (pathname !== '/') return
    const els = ['services', 'sectors'].map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el))
    // Active while the section crosses the middle band of the screen
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setSection((cur) => (e.isIntersecting ? e.target.id : cur === e.target.id ? null : cur))),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
  const current = (l: (typeof LINKS)[number]) =>
    l.match.some((p) => pathname === p || pathname.startsWith(p + '/'))
      ? ('page' as const)
      : pathname === '/' && l.href === `/#${section}`
        ? ('location' as const)
        : undefined

  useEffect(() => {
    // Solid once the page's blue hero (the first section in <main>) has scrolled up under the header
    const onScroll = () => {
      // A light (white) top band, like the live site's hero, needs the solid header from the start
      if (document.querySelector('#main > [data-hero-tone="light"]')) return setSolid(true)
      // The first block in the page flow: skip JSON-LD <script> tags (no size) and fixed overlays such as the
      // globe intro on the team page, which never scroll away and would keep the header transparent for good
      const hero = [...(document.getElementById('main')?.children ?? [])].find(
        (el) => el.tagName !== 'SCRIPT' && getComputedStyle(el).position !== 'fixed',
      )
      const bottom = hero ? hero.getBoundingClientRect().bottom : window.innerHeight * 0.8 - window.scrollY
      setSolid(bottom <= 76)
    }
    // Re-check on every page: the header stays mounted across navigations
    const raf = requestAnimationFrame(onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [pathname])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const light = !solid || open

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* The bar's frosted glass lives on this layer, not on <header>: an element with backdrop-filter stops its
          descendants from blurring the page, and the Services dropdown below needs to blur what's behind it */}
      <div
        aria-hidden
        className={`absolute inset-x-0 top-0 -z-10 h-[76px] transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          solid && !open ? 'bg-white/55 backdrop-blur-2xl backdrop-saturate-[1.8] shadow-[inset_0_-1px_0_rgba(255,255,255,0.7),0_8px_24px_-14px_rgba(7,26,61,0.25)]' : 'bg-transparent'
        }`}
      />
      <div className="r3-wrap flex h-[76px] items-center justify-between gap-6">
        <Link href="/" aria-label="RMCL home" className="relative block aspect-[1200/381] w-[140px] shrink-0 md:w-[168px]">
          {/* Both logos stay mounted and cross-fade, so no request is cancelled when the header changes */}
          {/* All-white (reversed) logo over the blue hero: the colour logo's blue globe disappears into the blue */}
          <Image
            src="/assets/brand/rmcl-logo-white-mono.png"
            alt={light ? 'Research and Management Consultants Ltd' : ''}
            fill
            preload
            sizes="168px"
            className={`object-contain object-left transition-opacity duration-300 ${light ? 'opacity-100' : 'opacity-0'}`}
          />
          <Image
            src="/assets/rmcl-logo.png"
            alt={light ? '' : 'Research and Management Consultants Ltd'}
            fill
            preload
            sizes="168px"
            className={`object-contain object-left transition-opacity duration-300 ${light ? 'opacity-0' : 'opacity-100'}`}
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) =>
            l.label === 'Services' ? (
              <ServicesMenu key={l.href} current={current(l)} pathname={pathname} />
            ) : (
              <Link key={l.href} href={l.href} aria-current={current(l)} className="r3-link text-[15px] font-medium text-[#071A3D]">
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className={`flex items-center gap-3 ${light ? 'r3-on-blue' : ''}`}>
          <Link href="/contact" className={`r3-btn hidden min-h-[44px] text-[15px] sm:inline-flex ${light ? 'r3-btn-light' : 'r3-btn-blue'}`}>
            Start a project
            <span className="r3-btn-dot !h-7 !w-7" aria-hidden>
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="r3-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${light ? 'bg-white/15 text-white' : 'bg-[#071A3D] text-white'}`}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div id="r3-menu" className="r3-on-blue fixed inset-0 top-[76px] z-40 flex flex-col bg-[#1E90FF] lg:hidden">
          {/* Scrolls when the services list is open on a short phone; "safe" centring never clips the top */}
          <nav aria-label="Mobile" className="r3-wrap flex flex-1 flex-col justify-center-safe gap-2 overflow-y-auto py-6">
            {LINKS.map((l) => {
              const link = (
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={current(l)}
                  className={`display py-1 text-[clamp(2.6rem,11vw,4rem)] font-bold text-white decoration-[3px] underline-offset-[10px] ${current(l) ? 'underline' : ''}`}
                >
                  {l.label}
                </Link>
              )
              if (l.label !== 'Services') return <div key={l.href}>{link}</div>
              return (
                <div key={l.href}>
                  <div className="flex items-center justify-between gap-4">
                    {link}
                    <button
                      type="button"
                      onClick={() => setMobileServices((v) => !v)}
                      aria-expanded={mobileServices}
                      aria-controls="r3-menu-services"
                      aria-label={mobileServices ? 'Hide services' : 'Show services'}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white"
                    >
                      <ChevronDown className={`h-6 w-6 transition-transform duration-300 ${mobileServices ? 'rotate-180' : ''}`} aria-hidden />
                    </button>
                  </div>
                  {mobileServices && (
                    <ul id="r3-menu-services" className="mb-3 mt-2 grid gap-x-6 sm:grid-cols-2">
                      {[...CORE_SERVICES, ...SPECIALIST_SERVICES].map((s) => (
                        <li key={s.href}>
                          <Link
                            href={s.href}
                            onClick={() => setOpen(false)}
                            aria-current={pathname === s.href ? 'page' : undefined}
                            className={`flex min-h-11 items-center text-[17px] font-medium text-white/90 ${pathname === s.href ? 'underline decoration-2 underline-offset-4' : ''}`}
                          >
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </nav>
          <div className="r3-wrap pb-10">
            <Link href="/contact" onClick={() => setOpen(false)} className="r3-btn r3-btn-light w-full justify-center">
              Start a project
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

/**
 * Desktop "Services" with its dropdown. Opens on hover; keyboard users open it with the arrow button next to the
 * link (Escape closes it and returns focus there). The panel is `invisible` when closed, so its links are
 * skipped by Tab until it opens.
 */
function ServicesMenu({ current, pathname }: { current: 'page' | 'location' | undefined; pathname: string }) {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          button.current?.focus()
        }
      }}
    >
      <div className="flex items-center gap-0.5">
        <Link href="/#services" aria-current={current} className="r3-link text-[15px] font-medium text-[#071A3D]">
          Services
        </Link>
        <button
          ref={button}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="r3-services-menu"
          aria-label={open ? 'Hide the services list' : 'Show the services list'}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#071A3D] transition-colors hover:bg-[#071A3D]/[0.06]"
        >
          <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </div>

      {/* pt-4 bridges the gap under the link, so the pointer can travel down without the panel closing */}
      <div
        id="r3-services-menu"
        className={`absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-4 transition-[translate,scale,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'visible translate-y-0 scale-100' : 'invisible -translate-y-2 scale-[0.98]'
        }`}
      >
        {/* Dark frosted glass with the RMCL globe, matching the team profile popup. The fade is on THIS element:
            any partly transparent parent switches the backdrop blur off until it is fully opaque, so fading the
            wrapper made the frost appear late. */}
        <div
          className={`relative overflow-hidden rounded-[22px] p-7 text-white backdrop-blur-[22px] backdrop-saturate-[1.6] transition-opacity duration-200 ease-out ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: 'linear-gradient(160deg, rgba(23,40,66,0.74) 0%, rgba(11,22,40,0.84) 100%)',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.10), 0 34px 70px -26px rgba(7,12,20,0.65)',
          }}
        >
          <RmclGlobe tone="dark" className="absolute -bottom-[22%] -right-[3%] h-[125%] w-auto opacity-[0.18]" />
          <div className="relative grid grid-cols-2 gap-8">
            {[
              { title: 'Core services', items: CORE_SERVICES },
              { title: 'Specialist services', items: SPECIALIST_SERVICES },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">{col.title}</p>
                <ul className="mt-3 grid">
                  {col.items.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        onClick={() => setOpen(false)}
                        aria-current={pathname === s.href ? 'page' : undefined}
                        className={`-mx-3 flex min-h-10 items-center rounded-[10px] px-3 text-[15px] font-medium transition-colors hover:bg-white/[0.08] hover:text-white ${
                          pathname === s.href ? 'bg-white/[0.10] text-[#38BDF8]' : 'text-white/75'
                        }`}
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div aria-hidden className="relative mt-5 h-px bg-white/[0.08]" />
          <Link
            href="/#services"
            onClick={() => setOpen(false)}
            className="r3-link relative mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-[#38BDF8]"
          >
            See all services on one page <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  )
}
