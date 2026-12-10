'use client'

/**
 * Admin Overview: live counts, publishing activity, a content health score with a
 * "needs attention" work list, recent activity and the team at a glance. Everything
 * is clickable through to the item or a filtered list.
 */
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion, animate } from 'framer-motion'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatDistanceToNowStrict, format, startOfMonth, subMonths, isAfter } from 'date-fns'
import {
  AlertTriangle, ArrowRight, CheckCircle2, ExternalLink, FileText, LayoutGrid, PenLine, Plus, RefreshCw, Search, Sparkles, UserRound, Users,
} from 'lucide-react'
import { api, Card } from '@/components/admin/ui'
import { useOpenPalette } from '@/components/admin/command-palette'
import { CHECKS, healthScore, insightIssues, memberIssues, tileIssues, type Issue } from '@/components/admin/content-health'

type Post = { id: string; title: string; summary: string; content: string; image: string; slug: string; published: boolean; createdAt: string; updatedAt: string }
type Tile = { id: string; title: string; description: string; image: string; slug: string; published: boolean; updatedAt: string }
type Member = { id: string; name: string; role: string; department: string; bio: string; imageUrl: string; expertise: string; active: boolean; updatedAt: string }
type Data = { posts: Post[]; tiles: Tile[]; team: Member[]; teamSync: { usingDatabase: boolean; builtInCount: number } | null }
type Kind = 'insight' | 'tile' | 'member'

const editHref = (kind: Kind, id: string) =>
  kind === 'insight' ? `/admin/dashboard/insights/${id}` : kind === 'tile' ? `/admin/dashboard/about/${id}` : `/admin/dashboard/team?edit=${id}`
const KIND_ICON = { insight: FileText, tile: LayoutGrid, member: UserRound }
const KIND_LABEL = { insight: 'Insight', tile: 'About tile', member: 'Team' }

export default function AdminOverviewPage() {
  const [data, setData] = useState<Data | null>(null)
  const [error, setError] = useState('')
  const [loadedAt, setLoadedAt] = useState<Date | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const openPalette = useOpenPalette()

  async function load() {
    setRefreshing(true)
    try {
      const [posts, tiles, team, teamSync] = await Promise.all([
        api<Post[]>('/api/admin/insights'),
        api<Tile[]>('/api/admin/about'),
        api<Member[]>('/api/admin/team'),
        api<{ usingDatabase: boolean; builtInCount: number }>('/api/admin/team/import').catch(() => null),
      ])
      setData({ posts, tiles, team, teamSync })
      setError('')
      setLoadedAt(new Date())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load content.')
    } finally {
      setRefreshing(false)
    }
  }
  useEffect(() => { load() }, [])

  const attention = useMemo(() => {
    if (!data) return []
    const rows: { kind: Kind; id: string; title: string; live: boolean; issues: Issue[] }[] = [
      ...data.posts.map((p) => ({ kind: 'insight' as const, id: p.id, title: p.title, live: p.published, issues: insightIssues(p) })),
      ...data.tiles.map((t) => ({ kind: 'tile' as const, id: t.id, title: t.title, live: t.published, issues: tileIssues(t) })),
      ...data.team.map((m) => ({ kind: 'member' as const, id: m.id, title: m.name, live: m.active, issues: memberIssues(m) })),
    ]
    const rank = (r: (typeof rows)[number]) => (r.live ? 10 : 0) + r.issues.reduce((n, i) => n + (i.severity === 'high' ? 3 : i.severity === 'medium' ? 2 : 1), 0)
    return rows.filter((r) => r.issues.length).sort((a, b) => rank(b) - rank(a))
  }, [data])

  const score = useMemo(() => {
    if (!data) return null
    const live = {
      posts: data.posts.filter((p) => p.published),
      tiles: data.tiles.filter((t) => t.published),
      team: data.team.filter((m) => m.active),
    }
    return healthScore(
      [...live.posts.map(insightIssues), ...live.tiles.map(tileIssues), ...live.team.map(memberIssues)],
      [...live.posts.map(() => CHECKS.insight), ...live.tiles.map(() => CHECKS.tile), ...live.team.map(() => CHECKS.member)],
    )
  }, [data])

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
  const drafts = data?.posts.filter((p) => !p.published) ?? []

  return (
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[13px] font-medium text-slate-500">{format(new Date(), 'EEEE d MMMM yyyy')}</p>
          <h1 className="mt-1 text-[28px] font-semibold tracking-tight text-slate-900">{greeting}</h1>
          <p className="mt-1 text-[14px] text-slate-500">
            {data
              ? attention.length
                ? `${attention.length} item${attention.length === 1 ? '' : 's'} could be improved${drafts.length ? ` and ${drafts.length} draft${drafts.length === 1 ? ' is' : 's are'} waiting` : ''}.`
                : 'Everything on the site is in good shape.'
              : 'Loading your content…'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={openPalette} className="hidden h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-[13.5px] text-slate-500 hover:border-slate-300 sm:inline-flex">
            <Search className="h-4 w-4" /> Search or jump to… <kbd className="rounded border border-slate-200 px-1.5 text-[11px]">Ctrl K</kbd>
          </button>
          <Link href="/admin/dashboard/team?new=1" className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-[14px] font-medium text-slate-700 hover:bg-slate-50">
            <Plus className="h-4 w-4" /> Member
          </Link>
          <Link href="/admin/dashboard/insights/new" className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 text-[14px] font-medium text-white hover:bg-[#16325A]">
            <PenLine className="h-4 w-4" /> Write an insight
          </Link>
        </div>
      </div>

      {error && (
        <div role="alert" className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-800">
          {error}
          <button type="button" onClick={load} className="font-medium underline">Try again</button>
        </div>
      )}

      {/* KPI row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi i={0} href="/admin/dashboard/insights?filter=published" label="Insights live" value={data?.posts.filter((p) => p.published).length}
          foot={data && `${data.posts.length} in total`} icon={<FileText className="h-[18px] w-[18px]" />} />
        <Kpi i={1} href="/admin/dashboard/insights?filter=draft" label="Drafts waiting" value={data ? drafts.length : undefined}
          foot={drafts[0] ? `Latest: ${[...drafts].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))[0].title}` : data ? 'Nothing waiting' : undefined}
          icon={<PenLine className="h-[18px] w-[18px]" />} tone={drafts.length ? 'amber' : 'blue'} />
        {data?.teamSync && !data.teamSync.usingDatabase ? (
          <Kpi i={2} href="/admin/dashboard/team" label="People on the Team page" value={data.teamSync.builtInCount} tone="amber"
            foot={`From the built-in list. Import to manage them here (${data.team.length} here now)`} icon={<Users className="h-[18px] w-[18px]" />} />
        ) : (
          <Kpi i={2} href="/admin/dashboard/team" label="People on the Team page" value={data?.team.filter((m) => m.active).length}
            foot={data && <AvatarStack people={data.team.filter((m) => m.active)} />} icon={<Users className="h-[18px] w-[18px]" />} />
        )}
        <HealthCard i={3} score={score} issues={attention.length} />
      </div>

      {/* Activity + attention */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <ActivityChart posts={data?.posts ?? null} />
        <AttentionPanel rows={attention} loading={!data} />
      </div>

      {/* Recent + team */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <RecentActivity data={data} />
        <div className="space-y-6">
          <TeamBreakdown team={data?.team ?? null} />
          <TilesSnapshot tiles={data?.tiles ?? null} />
        </div>
      </div>

      <div className="mt-8 flex items-center justify-end gap-2 text-[12.5px] text-slate-400">
        {loadedAt && <span>Updated {format(loadedAt, 'HH:mm')}</span>}
        <button type="button" onClick={load} disabled={refreshing} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 hover:bg-slate-100 hover:text-slate-600 disabled:opacity-50">
          <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} /> Refresh
        </button>
      </div>
    </div>
  )
}

// ── Pieces ────────────────────────────────────────────────────────────────────

function Appear({ i, children, className = '' }: { i: number; children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function CountUp({ value }: { value: number }) {
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? value : 0)
  useEffect(() => {
    if (reduce) return setShown(value)
    const c = animate(0, value, { duration: 0.6, ease: 'easeOut', onUpdate: (v) => setShown(Math.round(v)) })
    return () => c.stop()
  }, [value, reduce])
  return <>{shown}</>
}

function Kpi({ i, href, label, value, foot, icon, tone = 'blue' }: {
  i: number; href: string; label: string; value: number | undefined; foot?: ReactNode; icon: ReactNode; tone?: 'blue' | 'amber'
}) {
  return (
    <Appear i={i}>
      <Link href={href} className="group block h-full">
        <Card className="h-full p-5 transition-all group-hover:-translate-y-0.5 group-hover:border-[#AFCDEB] group-hover:shadow-[0_8px_24px_rgba(58,141,204,0.10)]">
          <div className="flex items-center justify-between">
            <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${tone === 'amber' ? 'bg-amber-50 text-amber-600' : 'bg-[#EEF6FD] text-[#3A8DCC]'}`}>{icon}</span>
            <ArrowRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-[#3A8DCC]" />
          </div>
          <p className="mt-4 text-[32px] font-semibold leading-none tabular-nums text-slate-900">
            {value === undefined ? <span className="inline-block h-8 w-10 animate-pulse rounded bg-slate-100" /> : <CountUp value={value} />}
          </p>
          <p className="mt-2 text-[14px] font-medium text-slate-700">{label}</p>
          <div className="mt-1 min-h-[1.25rem] truncate text-[12.5px] text-slate-500">{foot}</div>
        </Card>
      </Link>
    </Appear>
  )
}

function AvatarStack({ people }: { people: Member[] }) {
  const shown = people.slice(0, 5)
  return (
    <span className="flex items-center">
      {shown.map((p, k) => (
        <span key={p.id} title={p.name} className="-ml-1.5 first:ml-0 inline-flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-slate-200 text-[10px] font-semibold text-slate-600 ring-2 ring-white" style={{ zIndex: 10 - k }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {p.imageUrl ? <img src={p.imageUrl} alt="" className="h-full w-full object-cover" /> : p.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
        </span>
      ))}
      {people.length > shown.length && <span className="ml-1.5 text-[12px] text-slate-500">+{people.length - shown.length}</span>}
    </span>
  )
}

function HealthCard({ i, score, issues }: { i: number; score: number | null; issues: number }) {
  const r = 26
  const c = 2 * Math.PI * r
  const color = score === null ? '#CBD5E1' : score >= 85 ? '#10B981' : score >= 65 ? '#F59E0B' : '#EF4444'
  const reduce = useReducedMotion()
  return (
    <Appear i={i}>
      <a href="#attention" className="group block h-full">
        <Card className="flex h-full items-center gap-5 p-5 transition-all group-hover:-translate-y-0.5 group-hover:border-[#AFCDEB] group-hover:shadow-[0_8px_24px_rgba(58,141,204,0.10)]">
          <svg viewBox="0 0 64 64" className="h-[72px] w-[72px] shrink-0 -rotate-90" aria-hidden="true">
            <circle cx="32" cy="32" r={r} fill="none" stroke="#EEF2F7" strokeWidth="7" />
            <motion.circle
              cx="32" cy="32" r={r} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round"
              strokeDasharray={c}
              initial={{ strokeDashoffset: c }}
              animate={{ strokeDashoffset: c * (1 - (score ?? 0) / 100) }}
              transition={{ duration: reduce ? 0 : 0.9, ease: 'easeOut' }}
            />
          </svg>
          <div>
            <p className="text-[32px] font-semibold leading-none tabular-nums text-slate-900">
              {score === null ? <span className="inline-block h-8 w-12 animate-pulse rounded bg-slate-100" /> : <><CountUp value={score} /><span className="text-[18px] text-slate-400">%</span></>}
            </p>
            <p className="mt-2 text-[14px] font-medium text-slate-700">Content health</p>
            <p className="mt-1 text-[12.5px] text-slate-500">{score === null ? ' ' : issues ? `${issues} item${issues === 1 ? '' : 's'} to improve` : 'All checks pass'}</p>
          </div>
        </Card>
      </a>
    </Appear>
  )
}

function ActivityChart({ posts }: { posts: Post[] | null }) {
  const [range, setRange] = useState<6 | 12 | 24>(12)
  const series = useMemo(() => {
    const now = new Date()
    const months = Array.from({ length: range }, (_, k) => startOfMonth(subMonths(now, range - 1 - k)))
    return months.map((m, k) => {
      const next = months[k + 1] ?? startOfMonth(subMonths(now, -1))
      const inMonth = (d: string) => !isAfter(m, new Date(d)) && isAfter(next, new Date(d))
      return {
        month: format(m, range > 12 ? 'MMM yy' : 'MMM'),
        full: format(m, 'MMMM yyyy'),
        published: (posts ?? []).filter((p) => p.published && inMonth(p.createdAt)).length,
        drafts: (posts ?? []).filter((p) => !p.published && inMonth(p.createdAt)).length,
        edits: (posts ?? []).filter((p) => p.updatedAt !== p.createdAt && inMonth(p.updatedAt)).length,
      }
    })
  }, [posts, range])
  const total = series.reduce((n, s) => n + s.published + s.drafts, 0)

  return (
    <Appear i={4} className="h-full">
      <Card className="flex h-full flex-col p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-900">Publishing activity</h2>
            <p className="mt-0.5 text-[13px] text-slate-500">{posts ? `${total} insight${total === 1 ? '' : 's'} created in the last ${range} months` : 'Loading…'}</p>
          </div>
          <div className="flex rounded-lg border border-slate-200 p-0.5" role="group" aria-label="Time range">
            {([6, 12, 24] as const).map((r) => (
              <button key={r} type="button" onClick={() => setRange(r)} aria-pressed={range === r}
                className={`rounded-md px-2.5 py-1 text-[12.5px] ${range === r ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
                {r}M
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 min-h-64 flex-1" role="img" aria-label={`Bar chart of insights created per month over the last ${range} months`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={series} margin={{ top: 8, right: 4, left: -24, bottom: 0 }} barCategoryGap="28%">
              <CartesianGrid vertical={false} stroke="#EEF2F7" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} interval={range > 12 ? 2 : 0} />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
              <Tooltip cursor={{ fill: '#F1F5F9' }} content={<ChartTip />} />
              <Bar dataKey="published" name="Published" stackId="a" fill="#3A8DCC" isAnimationActive={false} />
              <Bar dataKey="drafts" name="Drafts" stackId="a" fill="#F5B94A" radius={[4, 4, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 flex items-center gap-4 text-[12.5px] text-slate-500">
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#3A8DCC]" /> Published</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-[#F5B94A]" /> Drafts</span>
        </div>
      </Card>
    </Appear>
  )
}

function ChartTip({ active, payload }: { active?: boolean; payload?: { payload: { full: string; published: number; drafts: number; edits: number } }[] }) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] shadow-lg">
      <p className="mb-1 font-semibold text-slate-800">{d.full}</p>
      <p className="text-slate-600">{d.published} published · {d.drafts} draft{d.drafts === 1 ? '' : 's'}</p>
      {d.edits > 0 && <p className="text-slate-400">{d.edits} edited this month</p>}
    </div>
  )
}

function AttentionPanel({ rows, loading }: { rows: { kind: Kind; id: string; title: string; live: boolean; issues: Issue[] }[]; loading: boolean }) {
  const [tab, setTab] = useState<'all' | Kind>('all')
  const [expanded, setExpanded] = useState(false)
  const shown = rows.filter((r) => tab === 'all' || r.kind === tab)
  const visible = expanded ? shown : shown.slice(0, 6)
  const count = (k: Kind) => rows.filter((r) => r.kind === k).length

  return (
    <Appear i={5} className="h-full">
      <Card className="flex h-full flex-col p-5">
        <div id="attention" className="scroll-mt-24 flex items-center justify-between gap-3">
          <h2 className="text-[15px] font-semibold text-slate-900">Needs attention</h2>
          {rows.length > 0 && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[12px] font-medium text-amber-700">{rows.length}</span>}
        </div>
        <div className="mt-3 flex gap-1 overflow-x-auto" role="tablist" aria-label="Filter by type">
          {(['all', 'insight', 'member', 'tile'] as const).map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => { setTab(t); setExpanded(false) }}
              className={`shrink-0 rounded-lg px-2.5 py-1 text-[12.5px] ${tab === t ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
              {t === 'all' ? 'All' : t === 'insight' ? `Insights ${count('insight')}` : t === 'member' ? `Team ${count('member')}` : `About ${count('tile')}`}
            </button>
          ))}
        </div>

        <div className="mt-3 flex-1">
          {loading ? (
            <div className="space-y-2">{[0, 1, 2, 3].map((k) => <div key={k} className="h-12 animate-pulse rounded-xl bg-slate-50" />)}</div>
          ) : shown.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <CheckCircle2 className="h-8 w-8 text-emerald-500" />
              <p className="mt-2 text-[14px] font-medium text-slate-800">Nothing to fix here</p>
              <p className="text-[13px] text-slate-500">Every item passes the checks.</p>
            </div>
          ) : (
            <ul className="space-y-1.5">
              {visible.map((r) => {
                const Icon = KIND_ICON[r.kind]
                const worst = r.issues.find((x) => x.severity === 'high') ?? r.issues[0]
                return (
                  <li key={`${r.kind}-${r.id}`}>
                    <Link href={editHref(r.kind, r.id)} className="group flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-slate-50">
                      <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${worst.severity === 'high' ? 'bg-red-500' : worst.severity === 'medium' ? 'bg-amber-500' : 'bg-slate-300'}`} />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          <span className="truncate text-[13.5px] font-medium text-slate-800 group-hover:text-[#3A8DCC]">{r.title}</span>
                          {!r.live && <span className="shrink-0 text-[11px] text-slate-400">{r.kind === 'insight' ? 'draft' : 'hidden'}</span>}
                        </span>
                        <span className="mt-0.5 block truncate text-[12.5px] text-slate-500">
                          {r.issues.map((x) => x.label).join(' · ')}
                        </span>
                      </span>
                      <span className="shrink-0 self-center text-[12px] font-medium text-[#3A8DCC] opacity-0 group-hover:opacity-100">Fix</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
        {shown.length > 6 && (
          <button type="button" onClick={() => setExpanded((e) => !e)} className="mt-3 text-left text-[13px] font-medium text-[#3A8DCC] hover:underline">
            {expanded ? 'Show fewer' : `Show all ${shown.length}`}
          </button>
        )}
      </Card>
    </Appear>
  )
}

function RecentActivity({ data }: { data: Data | null }) {
  const [filter, setFilter] = useState<'all' | Kind>('all')
  const items = useMemo(() => {
    if (!data) return []
    return [
      ...data.posts.map((p) => ({ kind: 'insight' as const, id: p.id, title: p.title, at: p.updatedAt, live: p.published, created: p.createdAt === p.updatedAt, href: `/insights/${p.slug}` })),
      ...data.tiles.map((t) => ({ kind: 'tile' as const, id: t.id, title: t.title, at: t.updatedAt, live: t.published, created: false, href: `/about/${t.slug}` })),
      ...data.team.map((m) => ({ kind: 'member' as const, id: m.id, title: m.name, at: m.updatedAt, live: m.active, created: false, href: '/team' })),
    ]
      .filter((x) => filter === 'all' || x.kind === filter)
      .sort((a, b) => +new Date(b.at) - +new Date(a.at))
      .slice(0, 8)
  }, [data, filter])

  return (
    <Appear i={6}>
      <Card className="h-full p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[15px] font-semibold text-slate-900">Recent activity</h2>
          <select aria-label="Show activity for" value={filter} onChange={(e) => setFilter(e.target.value as typeof filter)}
            className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-[12.5px] text-slate-600">
            <option value="all">Everything</option>
            <option value="insight">Insights</option>
            <option value="member">Team</option>
            <option value="tile">About tiles</option>
          </select>
        </div>
        {!data ? (
          <div className="mt-4 space-y-3">{[0, 1, 2, 3, 4].map((k) => <div key={k} className="h-9 animate-pulse rounded-lg bg-slate-50" />)}</div>
        ) : items.length === 0 ? (
          <p className="mt-6 text-center text-[14px] text-slate-500">No activity yet.</p>
        ) : (
          <ol className="relative mt-4 space-y-1 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-px before:bg-slate-100">
            {items.map((x) => {
              const Icon = KIND_ICON[x.kind]
              return (
                <li key={`${x.kind}-${x.id}`} className="group relative flex items-center gap-3 rounded-xl py-1.5 pr-2">
                  <span className="relative z-10 flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-slate-200">
                    <Icon className="h-3.5 w-3.5 text-slate-500" />
                  </span>
                  <Link href={editHref(x.kind, x.id)} className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] text-slate-700 group-hover:text-[#3A8DCC]">
                      <span className="font-medium text-slate-900">{x.title}</span>{' '}
                      {x.created ? 'was created' : 'was edited'}
                    </span>
                    <span className="text-[12px] text-slate-400">
                      {KIND_LABEL[x.kind]} · {formatDistanceToNowStrict(new Date(x.at), { addSuffix: true })}
                    </span>
                  </Link>
                  {x.live && (
                    <a href={x.href} target="_blank" rel="noopener noreferrer" aria-label={`View “${x.title}” on the website`}
                      className="rounded-lg p-1.5 text-slate-300 opacity-0 hover:bg-slate-100 hover:text-slate-600 focus:opacity-100 group-hover:opacity-100">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </li>
              )
            })}
          </ol>
        )}
      </Card>
    </Appear>
  )
}

function TeamBreakdown({ team }: { team: Member[] | null }) {
  const depts = useMemo(() => {
    const m = new Map<string, number>()
    ;(team ?? []).filter((t) => t.active).forEach((t) => m.set(t.department, (m.get(t.department) ?? 0) + 1))
    return [...m.entries()].sort((a, b) => b[1] - a[1])
  }, [team])
  const max = Math.max(1, ...depts.map((d) => d[1]))
  const hidden = (team ?? []).filter((t) => !t.active).length

  return (
    <Appear i={7}>
      <Card className="p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-slate-900">Team by department</h2>
          <Link href="/admin/dashboard/team" className="text-[12.5px] font-medium text-[#3A8DCC] hover:underline">Manage</Link>
        </div>
        {!team ? (
          <div className="mt-4 h-24 animate-pulse rounded-xl bg-slate-50" />
        ) : depts.length === 0 ? (
          <p className="mt-4 text-[13.5px] text-slate-500">No one is shown on the Team page yet.</p>
        ) : (
          <ul className="mt-4 space-y-2.5">
            {depts.map(([d, n]) => (
              <li key={d} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1">
                <span className="truncate text-[13px] text-slate-700">{d}</span>
                <span className="text-[12.5px] tabular-nums text-slate-500">{n}</span>
                <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <motion.span className="block h-full rounded-full bg-[#3A8DCC]" initial={{ width: 0 }} animate={{ width: `${(n / max) * 100}%` }} transition={{ duration: 0.6, ease: 'easeOut' }} />
                </span>
              </li>
            ))}
          </ul>
        )}
        {hidden > 0 && <p className="mt-4 text-[12.5px] text-slate-500">{hidden} hidden from the site</p>}
      </Card>
    </Appear>
  )
}

function TilesSnapshot({ tiles }: { tiles: Tile[] | null }) {
  return (
    <Appear i={8}>
      <Card className="p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-slate-900">About tiles</h2>
          <Link href="/admin/dashboard/about" className="text-[12.5px] font-medium text-[#3A8DCC] hover:underline">Manage</Link>
        </div>
        {!tiles ? (
          <div className="mt-4 h-16 animate-pulse rounded-xl bg-slate-50" />
        ) : (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tiles.length === 0 && <p className="text-[13.5px] text-slate-500">No tiles yet.</p>}
            {[...tiles].sort((a, b) => Number(b.published) - Number(a.published)).map((t) => (
              <Link key={t.id} href={`/admin/dashboard/about/${t.id}`}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[12.5px] hover:border-[#AFCDEB] ${t.published ? 'border-slate-200 text-slate-700' : 'border-dashed border-slate-300 text-slate-400'}`}>
                {tileIssues(t).length > 0 && <AlertTriangle className="h-3 w-3 text-amber-500" />}
                {t.title}
              </Link>
            ))}
          </div>
        )}
        <p className="mt-4 flex items-start gap-2 text-[12.5px] leading-relaxed text-slate-500">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
          Tiles have their own pages at /about/… but aren’t linked from the homepage yet.
        </p>
      </Card>
    </Appear>
  )
}
