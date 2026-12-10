'use client'

/**
 * Admin command palette (Ctrl/⌘+K or "/"): jump to any page, run an action,
 * or open any insight, About tile or team member by typing part of its name.
 */
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { Command } from 'cmdk'
import { ExternalLink, FileText, LayoutDashboard, LayoutGrid, LogOut, Plus, Search, UserRound, Users } from 'lucide-react'
import { api } from '@/components/admin/ui'

type Item = { id: string; label: string; hint?: string; href: string; icon: typeof Search; group: string; external?: boolean }

const STATIC: Item[] = [
  { id: 'go-overview', group: 'Go to', label: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
  { id: 'go-insights', group: 'Go to', label: 'Insights', href: '/admin/dashboard/insights', icon: FileText },
  { id: 'go-drafts', group: 'Go to', label: 'Insight drafts', href: '/admin/dashboard/insights?filter=draft', icon: FileText },
  { id: 'go-about', group: 'Go to', label: 'About tiles', href: '/admin/dashboard/about', icon: LayoutGrid },
  { id: 'go-team', group: 'Go to', label: 'Team', href: '/admin/dashboard/team', icon: Users },
  { id: 'new-insight', group: 'Create', label: 'New insight', hint: 'N', href: '/admin/dashboard/insights/new', icon: Plus },
  { id: 'new-tile', group: 'Create', label: 'New About tile', href: '/admin/dashboard/about/new', icon: Plus },
  { id: 'new-member', group: 'Create', label: 'Add team member', href: '/admin/dashboard/team?new=1', icon: Plus },
  { id: 'site', group: 'Other', label: 'Open the website', href: '/', icon: ExternalLink, external: true },
]

const PaletteContext = createContext<() => void>(() => {})
export const useOpenPalette = () => useContext(PaletteContext)

const isTyping = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName))

export function CommandPaletteProvider({ children, onSignOut }: { children: ReactNode; onSignOut: () => void }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [content, setContent] = useState<Item[] | null>(null)
  const openPalette = useCallback(() => setOpen(true), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !isTyping(e.target))) {
        e.preventDefault()
        setOpen((o) => !o)
      } else if (e.key.toLowerCase() === 'n' && !e.metaKey && !e.ctrlKey && !e.altKey && !isTyping(e.target)) {
        router.push('/admin/dashboard/insights/new')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [router])

  // Load searchable content each time the palette opens, so it reflects recent edits.
  useEffect(() => {
    if (!open) return
    type P = { id: string; title: string; slug: string; published: boolean }
    type M = { id: string; name: string; role: string; active: boolean }
    Promise.all([
      api<P[]>('/api/admin/insights').catch(() => []),
      api<P[]>('/api/admin/about').catch(() => []),
      api<M[]>('/api/admin/team').catch(() => []),
    ]).then(([posts, tiles, team]) =>
      setContent([
        ...posts.map((p) => ({ id: `i-${p.id}`, group: 'Insights', label: p.title, hint: p.published ? 'Published' : 'Draft', href: `/admin/dashboard/insights/${p.id}`, icon: FileText })),
        ...tiles.map((t) => ({ id: `a-${t.id}`, group: 'About tiles', label: t.title, hint: t.published ? 'Published' : 'Hidden', href: `/admin/dashboard/about/${t.id}`, icon: LayoutGrid })),
        ...team.map((m) => ({ id: `t-${m.id}`, group: 'Team', label: m.name, hint: m.role, href: `/admin/dashboard/team?edit=${m.id}`, icon: UserRound })),
      ]),
    )
  }, [open])

  function run(item: Item) {
    setOpen(false)
    if (item.external) window.open(item.href, '_blank', 'noopener,noreferrer')
    else router.push(item.href)
  }

  const all = [...STATIC, ...(content ?? [])]
  const groups = [...new Set(all.map((i) => i.group))]

  return (
    <PaletteContext.Provider value={openPalette}>
      {children}
      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Search the admin"
        overlayClassName="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[2px]"
        contentClassName="fixed left-1/2 top-[12vh] z-50 w-[min(92vw,38rem)] -translate-x-1/2 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200"
      >
        <div className="flex items-center gap-3 border-b border-slate-100 px-4">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <Command.Input
            autoFocus
            placeholder="Search insights, tiles, people, or type a command…"
            className="h-14 w-full bg-transparent text-[15px] text-slate-900 outline-none placeholder:text-slate-400"
          />
          <kbd className="hidden rounded-md border border-slate-200 px-1.5 py-0.5 text-[11px] text-slate-400 sm:block">Esc</kbd>
        </div>
        <Command.List className="max-h-[min(60vh,26rem)] overflow-y-auto p-2">
          <Command.Empty className="px-3 py-10 text-center text-[14px] text-slate-500">
            {content === null ? 'Loading content…' : 'Nothing matches.'}
          </Command.Empty>
          {groups.map((g) => (
            <Command.Group
              key={g}
              heading={g}
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-[11.5px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.08em] [&_[cmdk-group-heading]]:text-slate-400"
            >
              {all.filter((i) => i.group === g).map((item) => (
                <Command.Item
                  key={item.id}
                  value={`${item.label} ${item.group} ${item.hint ?? ''}`}
                  onSelect={() => run(item)}
                  className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] text-slate-700 data-[selected=true]:bg-[#EEF6FD] data-[selected=true]:text-slate-900"
                >
                  <item.icon className="h-4 w-4 shrink-0 text-slate-400" />
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.hint && <span className="shrink-0 text-[12px] text-slate-400">{item.hint}</span>}
                </Command.Item>
              ))}
            </Command.Group>
          ))}
          <Command.Group heading="Account" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-[11.5px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.08em] [&_[cmdk-group-heading]]:text-slate-400">
            <Command.Item
              value="Sign out log out"
              onSelect={() => { setOpen(false); onSignOut() }}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] text-slate-700 data-[selected=true]:bg-red-50 data-[selected=true]:text-red-700"
            >
              <LogOut className="h-4 w-4 text-slate-400" /> Sign out
            </Command.Item>
          </Command.Group>
        </Command.List>
        <div className="flex items-center gap-4 border-t border-slate-100 px-4 py-2.5 text-[12px] text-slate-400">
          <span><kbd className="font-sans">↑↓</kbd> move</span>
          <span><kbd className="font-sans">Enter</kbd> open</span>
          <span className="ml-auto"><kbd className="font-sans">N</kbd> new insight anywhere</span>
        </div>
      </Command.Dialog>
    </PaletteContext.Provider>
  )
}
