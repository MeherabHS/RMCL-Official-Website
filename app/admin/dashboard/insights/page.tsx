'use client'

import { Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { ExternalLink, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { api, Button, Card, ConfirmDialog, EmptyState, inputClass, Notice, PageHeader, StatusBadge, type NoticeState } from '@/components/admin/ui'
import type { InsightPost } from '@/components/admin/insight-editor'
import { insightIssues } from '@/components/admin/content-health'

const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export default function AdminInsightsPage() {
  return <Suspense><InsightsList /></Suspense>
}

type Filter = 'all' | 'published' | 'draft' | 'attention'

function InsightsList() {
  const params = useSearchParams()
  const [posts, setPosts] = useState<InsightPost[] | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  // ?filter=draft|published|attention deep links from the Overview and command palette
  useEffect(() => {
    const f = params.get('filter')
    if (f === 'draft' || f === 'published' || f === 'attention' || f === 'all') setFilter(f)
  }, [params])
  const [toDelete, setToDelete] = useState<InsightPost | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [notice, setNotice] = useState<NoticeState>(null)
  const closeNotice = useCallback(() => setNotice(null), [])

  const load = useCallback(() => {
    api<InsightPost[]>('/api/admin/insights')
      .then(setPosts)
      .catch((e) => { setPosts([]); setNotice({ kind: 'error', text: e.message }) })
  }, [])
  useEffect(load, [load])

  const shown = useMemo(
    () =>
      (posts ?? [])
        .filter((p) => filter === 'all' || (filter === 'attention' ? insightIssues(p).length > 0 : (filter === 'published') === p.published))
        .filter((p) => `${p.title} ${p.summary}`.toLowerCase().includes(query.trim().toLowerCase())),
    [posts, filter, query],
  )

  async function togglePublish(p: InsightPost) {
    setBusyId(p.id)
    try {
      await api(`/api/admin/insights/${p.id}`, { method: 'PUT', json: { published: !p.published } })
      setNotice({ kind: 'success', text: p.published ? `“${p.title}” is now hidden from the website.` : `“${p.title}” is now live.` })
      load()
    } catch (e) {
      setNotice({ kind: 'error', text: e instanceof Error ? e.message : 'Could not update.' })
    } finally {
      setBusyId(null)
    }
  }

  async function confirmDelete() {
    if (!toDelete) return
    setBusyId(toDelete.id)
    try {
      await api(`/api/admin/insights/${toDelete.id}`, { method: 'DELETE' })
      setNotice({ kind: 'success', text: 'Insight deleted.' })
      setToDelete(null)
      load()
    } catch (e) {
      setNotice({ kind: 'error', text: e instanceof Error ? e.message : 'Could not delete.' })
    } finally {
      setBusyId(null)
    }
  }

  const counts = {
    all: posts?.length ?? 0,
    published: posts?.filter((p) => p.published).length ?? 0,
    draft: posts?.filter((p) => !p.published).length ?? 0,
    attention: posts?.filter((p) => insightIssues(p).length > 0).length ?? 0,
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Insights"
        description="Research summaries and articles shown on the Insights section and their own pages."
        actions={
          <Link href="/admin/dashboard/insights/new" className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 text-[14px] font-medium text-white hover:bg-[#16325A]">
            <Plus className="h-4 w-4" /> New insight
          </Link>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[14rem] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input aria-label="Search insights" className={`${inputClass} pl-9`} placeholder="Search by title or summary" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="flex rounded-xl border border-slate-200 bg-white p-0.5" role="group" aria-label="Filter">
          {(['all', 'published', 'draft', 'attention'] as const).map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`h-9 rounded-lg px-3 text-[13px] capitalize ${filter === f ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
              {f === 'draft' ? 'Drafts' : f === 'attention' ? 'Needs work' : f} <span className="tabular-nums opacity-60">{counts[f]}</span>
            </button>
          ))}
        </div>
      </div>

      {posts === null ? (
        <Card className="px-6 py-16 text-center text-[14px] text-slate-500">Loading…</Card>
      ) : posts.length === 0 ? (
        <EmptyState
          title="No insights yet"
          body="Write your first insight. You can save it as a draft and publish when it's ready."
          action={<Link href="/admin/dashboard/insights/new" className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 text-[14px] font-medium text-white"><Plus className="h-4 w-4" /> New insight</Link>}
        />
      ) : shown.length === 0 ? (
        <Card className="px-6 py-12 text-center text-[14px] text-slate-500">No insights match.</Card>
      ) : (
        <Card className="overflow-hidden">
          <ul className="divide-y divide-slate-100">
            {shown.map((p) => (
              <li key={p.id} className="flex items-center gap-4 px-4 py-3.5 sm:px-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {p.image ? <img src={p.image} alt="" className="hidden h-12 w-16 shrink-0 rounded-lg border border-slate-200 object-cover sm:block" />
                  : <span className="hidden h-12 w-16 shrink-0 rounded-lg bg-slate-100 sm:block" />}
                <div className="min-w-0 flex-1">
                  <Link href={`/admin/dashboard/insights/${p.id}`} className="block truncate text-[14.5px] font-medium text-slate-900 hover:text-[#3A8DCC]">{p.title}</Link>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-slate-500">
                    <StatusBadge published={p.published} />
                    <span>Edited {fmt(p.updatedAt)}</span>
                    {insightIssues(p).length > 0 && (
                      <span className="text-amber-700" title={insightIssues(p).map((i) => i.label).join(' · ')}>
                        {insightIssues(p).length} to fix: {insightIssues(p)[0].label.toLowerCase()}
                      </span>
                    )}
                    <span className="hidden md:inline">/insights/{p.slug}</span>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {p.published && (
                    <a href={`/insights/${p.slug}`} target="_blank" rel="noopener noreferrer" aria-label={`View “${p.title}” on the website`} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => togglePublish(p)} loading={busyId === p.id && !toDelete}>
                    {p.published ? 'Unpublish' : 'Publish'}
                  </Button>
                  <Link href={`/admin/dashboard/insights/${p.id}`} aria-label={`Edit “${p.title}”`} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                    <Pencil className="h-4 w-4" />
                  </Link>
                  <button type="button" onClick={() => setToDelete(p)} aria-label={`Delete “${p.title}”`} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete this insight?"
        body={<>“{toDelete?.title}” will be removed from the website permanently. To hide it temporarily, unpublish it instead.</>}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
        busy={Boolean(toDelete) && busyId === toDelete?.id}
      />
      <Notice notice={notice} onClose={closeNotice} />
    </div>
  )
}
