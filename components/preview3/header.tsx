'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from './r3-link'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Sectors', href: '/#sectors' },
  { label: 'Work', href: '/case-studies' },
  { label: 'Insights', href: '/insights' },
  { label: 'Team', href: '/team' },
]

/** Transparent over the blue hero; a white bar once the hero has scrolled away. */
export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        solid && !open ? 'bg-white/55 backdrop-blur-2xl backdrop-saturate-[1.8] shadow-[inset_0_-1px_0_rgba(255,255,255,0.7),0_8px_24px_-14px_rgba(7,26,61,0.25)]' : 'bg-transparent'
      }`}
    >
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
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`r3-link text-[15px] font-medium text-[#071A3D]`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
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
        <div id="r3-menu" className="fixed inset-0 top-[76px] z-40 flex flex-col bg-[#1E90FF] lg:hidden">
          <nav aria-label="Mobile" className="r3-wrap flex flex-1 flex-col justify-center gap-2">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="display py-1 text-[clamp(2.6rem,11vw,4rem)] font-bold text-white">
                {l.label}
              </Link>
            ))}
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
