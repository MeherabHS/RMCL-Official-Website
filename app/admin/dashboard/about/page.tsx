'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowUp, ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react'
import { api, Button, Card, ConfirmDialog, EmptyState, Notice, PageHeader, StatusBadge, type NoticeState } from '@/components/admin/ui'
import type { AboutItem } from '@/components/admin/about-editor'

const newButton = (
  <Link href="/admin/dashboard/about/new" className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#0B1F3A] px-4 text-[14px] font-medium text-white hover:bg-[#16325A]">
    <Plus className="h-4 w-4" /> New tile
  </Link>
)

export default function AdminAboutPage() {
  const [items, setItems] = useState<AboutItem[] | null>(null)
  const [toDelete, setToDelete] = useState<AboutItem | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [notice, setNotice] = useState<NoticeState>(null)
  const closeNotice = useCallback(() => setNotice(null), [])
  const fail = (e: unknown) => setNotice({ kind: 'error', text: e instanceof Error ? e.message : 'Something went wrong.' })

  const load = useCallback(() => {
    api<AboutItem[]>('/api/admin/about')
      .then((all) => setItems([...all].sort((a, b) => a.order - b.order)))
      .catch((e) => { setItems([]); fail(e) })
  }, [])
  useEffect(load, [load])

  async function run(id: string, fn: () => Promise<unknown>, ok: string) {
    setBusy(id)
    try {
      await fn()
      setNotice({ kind: 'success', text: ok })
      load()
    } catch (e) {
      fail(e)
    } finally {
      setBusy(null)
    }
  }

  const move = (i: number, dir: -1 | 1) => {
    if (!items) return
    if (!items[i + dir]) return
    const next = [...items]
    ;[next[i], next[i + dir]] = [next[i + dir], next[i]]
    // Renumber 1..n so old gaps or duplicate `order` values can't leave ties.
    run(items[i].id, () => Promise.all(
      next.map((it, k) => (it.order === k + 1 ? null : api(`/api/admin/about/${it.id}`, { method: 'PUT', json: { order: k + 1 } }))),
    ), 'Order updated.')
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader title="About tiles" description="Each tile has its own page at /about/… with a title, description and image." actions={newButton} />

      {items === null ? (
        <Card className="px-6 py-16 text-center text-[14px] text-slate-500">Loading…</Card>
      ) : items.length === 0 ? (
        <EmptyState title="No About tiles yet" body="Add a tile to describe a sector or area of work." action={newButton} />
      ) : (
        <Card className="overflow-hidden">
          <ul className="divide-y divide-slate-100">
            {items.map((it, i) => (
              <li key={it.id} className="flex items-center gap-4 px-4 py-3.5 sm:px-5">
                <div className="flex flex-col">
                  <button type="button" onClick={() => move(i, -1)} disabled={i === 0 || Boolean(busy)} aria-label={`Move “${it.title}” up`} className="rounded p-0.5 text-slate-400 hover:text-slate-700 disabled:opacity-30">
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1 || Boolean(busy)} aria-label={`Move “${it.title}” down`} className="rounded p-0.5 text-slate-400 hover:text-slate-700 disabled:opacity-30">
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {it.image ? <img src={it.image} alt="" className="hidden h-12 w-16 shrink-0 rounded-lg border border-slate-200 object-cover sm:block" /> : <span className="hidden h-12 w-16 shrink-0 rounded-lg bg-slate-100 sm:block" />}
                <div className="min-w-0 flex-1">
                  <Link href={`/admin/dashboard/about/${it.id}`} className="block truncate text-[14.5px] font-medium text-slate-900 hover:text-[#3A8DCC]">{it.title}</Link>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-slate-500">
                    <StatusBadge published={it.published} />
                    <span className="hidden md:inline">/about/{it.slug}</span>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {it.published && (
                    <a href={`/about/${it.slug}`} target="_blank" rel="noopener noreferrer" aria-label={`View “${it.title}” on the website`} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  <Button size="sm" variant="ghost" loading={busy === it.id && !toDelete}
                    onClick={() => run(it.id, () => api(`/api/admin/about/${it.id}`, { method: 'PUT', json: { published: !it.published } }), it.published ? 'Tile hidden.' : 'Tile is live.')}>
                    {it.published ? 'Hide' : 'Publish'}
                  </Button>
                  <Link href={`/admin/dashboard/about/${it.id}`} aria-label={`Edit “${it.title}”`} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                    <Pencil className="h-4 w-4" />
                  </Link>
                  <button type="button" onClick={() => setToDelete(it)} aria-label={`Delete “${it.title}”`} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600">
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
        title="Delete this tile?"
        body={<>“{toDelete?.title}” and its page will be removed permanently. To take it down temporarily, hide it instead.</>}
        busy={Boolean(toDelete) && busy === toDelete?.id}
        onCancel={() => setToDelete(null)}
        onConfirm={() => toDelete && run(toDelete.id, async () => { await api(`/api/admin/about/${toDelete.id}`, { method: 'DELETE' }); setToDelete(null) }, 'Tile deleted.')}
      />
      <Notice notice={notice} onClose={closeNotice} />
    </div>
  )
}
