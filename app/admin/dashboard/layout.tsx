'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ExternalLink, FileText, LayoutDashboard, LayoutGrid, LogOut, Menu, Search, Users, X } from 'lucide-react'
import { CommandPaletteProvider, useOpenPalette } from '@/components/admin/command-palette'

const NAV = [
  { href: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/admin/dashboard/insights', label: 'Insights', icon: FileText },
  { href: '/admin/dashboard/about', label: 'About tiles', icon: LayoutGrid },
  { href: '/admin/dashboard/team', label: 'Team', icon: Users },
]

export default function AdminShell({ children }: { children: ReactNode }) {
  const router = useRouter()
  async function signOut() {
    await fetch('/api/admin/logout', { method: 'POST' }).catch(() => {})
    router.push('/admin/login')
  }
  return (
    <CommandPaletteProvider onSignOut={signOut}>
      <Shell signOut={signOut}>{children}</Shell>
    </CommandPaletteProvider>
  )
}

function SearchButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-left text-[14px] text-white/60 hover:border-white/20 hover:text-white"
    >
      <Search className="h-[18px] w-[18px]" />
      <span className="flex-1">Search…</span>
      <kbd className="rounded border border-white/15 px-1.5 text-[11px] text-white/50">Ctrl K</kbd>
    </button>
  )
}

function Shell({ children, signOut }: { children: ReactNode; signOut: () => void }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const openPalette = useOpenPalette()

  const nav = (
    <nav className="flex flex-col gap-1" aria-label="Admin">
      {NAV.map(({ href, label, icon: Icon, exact }) => {
        const active = exact ? pathname === href : pathname?.startsWith(href)
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            aria-current={active ? 'page' : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition-colors ${
              active ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Icon className="h-[18px] w-[18px]" />
            {label}
          </Link>
        )
      })}
    </nav>
  )

  const footer = (
    <div className="flex flex-col gap-1 border-t border-white/10 pt-4">
      <a
        href="/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] text-white/60 hover:bg-white/5 hover:text-white"
      >
        <ExternalLink className="h-[18px] w-[18px]" />
        View website
      </a>
      <button
        type="button"
        onClick={signOut}
        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] text-white/60 hover:bg-red-500/10 hover:text-red-200"
      >
        <LogOut className="h-[18px] w-[18px]" />
        Sign out
      </button>
    </div>
  )

  const brand = (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[13px] font-bold text-[#0B1F3A]">RM</span>
      <div className="leading-tight">
        <p className="text-[15px] font-semibold text-white">RMCL</p>
        <p className="text-[12px] text-white/50">Content manager</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen lg:pl-64">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col gap-8 bg-[#0B1F3A] px-4 py-6 lg:flex">
        {brand}
        <SearchButton onClick={openPalette} />
        <div className="-mt-4 flex-1">{nav}</div>
        {footer}
      </aside>

      {/* Mobile top bar + drawer */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-[#0B1F3A] px-4 lg:hidden">
        {brand}
        <div className="flex items-center gap-1">
          <button type="button" onClick={openPalette} aria-label="Search" className="rounded-lg p-2 text-white/80 hover:bg-white/10">
            <Search className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-lg p-2 text-white/80 hover:bg-white/10">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-slate-900/50" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-72 flex-col gap-8 bg-[#0B1F3A] px-4 py-6">
            <div className="flex items-center justify-between">
              {brand}
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-lg p-2 text-white/80 hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1">{nav}</div>
            {footer}
          </div>
        </div>
      )}

      <main className="px-4 py-8 sm:px-8 lg:px-10">{children}</main>
    </div>
  )
}
