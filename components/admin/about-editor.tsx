'use client'

/** Editor for one About tile, with a live preview of its public /about/[slug] page. */
import { useCallback, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { generateSlug } from '@/lib/slug'
import { PreviewPane } from '@/components/admin/preview-pane'
import { api, Button, Card, Field, FileInput, inputClass, Notice, StatusBadge, useUnsavedGuard, type NoticeState } from '@/components/admin/ui'

export type AboutItem = {
  id: string
  title: string
  description: string
  image: string
  slug: string
  order: number
  published: boolean
  updatedAt: string
}

export function AboutEditor({ item, others }: { item: AboutItem | null; others: AboutItem[] }) {
  const router = useRouter()
  const [title, setTitle] = useState(item?.title ?? '')
  const [description, setDescription] = useState(item?.description ?? '')
  const [image, setImage] = useState(item?.image ?? '')
  const [slug, setSlug] = useState(item?.slug ?? '')
  const [slugTouched, setSlugTouched] = useState(Boolean(item))
  const [live, setLive] = useState({ published: item?.published ?? false, slug: item?.slug ?? '' })
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState<NoticeState>(null)
  const closeNotice = useCallback(() => setNotice(null), [])

  const effectiveSlug = slugTouched ? slug : generateSlug(title)
  const snapshot = JSON.stringify({ title, description, image, slug: effectiveSlug })
  const [saved, setSaved] = useState(() => (item ? snapshot : JSON.stringify({ title: '', description: '', image: '', slug: '' })))
  const dirty = snapshot !== saved
  useUnsavedGuard(dirty)

  async function save(publish: boolean) {
    const missing = [!title.trim() && 'a title', !description.trim() && 'a description', !effectiveSlug && 'a page address'].filter(Boolean)
    if (missing.length) return setNotice({ kind: 'error', text: `Add ${missing.join(', ')} before saving.` })
    setSaving(true)
    try {
      const body = { title: title.trim(), description: description.trim(), image, slug: effectiveSlug, published: publish }
      const res = item
        ? await api<AboutItem>(`/api/admin/about/${item.id}`, { method: 'PUT', json: body })
        : await api<AboutItem>('/api/admin/about', { method: 'POST', json: body })
      // The create endpoint has no `published` field and always publishes; hide it straight away if this was a draft.
      const final = !item && !publish ? await api<AboutItem>(`/api/admin/about/${res.id}`, { method: 'PUT', json: { published: false } }) : res
      setLive({ published: final.published, slug: final.slug })
      setTitle(final.title)
      setDescription(final.description)
      setSlug(final.slug)
      setSlugTouched(true)
      setSaved(JSON.stringify({ title: final.title, description: final.description, image, slug: final.slug }))
      setNotice({ kind: 'success', text: final.published ? 'Saved and live on the website.' : 'Saved as hidden. It is not visible on the website.' })
      if (!item) router.replace(`/admin/dashboard/about/${final.id}`)
    } catch (e) {
      setNotice({ kind: 'error', text: e instanceof Error ? e.message : 'Could not save.' })
    } finally {
      setSaving(false)
    }
  }

  const draft = {
    item: { id: item?.id ?? 'new', title: title || 'Untitled tile', description: description || 'Your description appears here.', image, slug: effectiveSlug },
    relatedItems: others.filter((o) => o.published && o.id !== item?.id).slice(0, 3),
  }

  return (
    <div className="-mx-4 -my-8 sm:-mx-8 lg:-mx-10">
      <div className="sticky top-14 z-20 flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-8 lg:top-0 lg:px-10">
        <Link href="/admin/dashboard/about" className="inline-flex items-center gap-1.5 text-[13px] text-slate-500 hover:text-slate-800">
          <ArrowLeft className="h-4 w-4" /> About tiles
        </Link>
        <span className="text-slate-300">/</span>
        <span className="min-w-0 max-w-[40ch] truncate text-[14px] font-medium text-slate-800">{title || 'New tile'}</span>
        {item && <StatusBadge published={live.published} />}
        <span className={`text-[12.5px] ${dirty ? 'text-amber-600' : 'text-slate-400'}`}>{dirty ? 'Unsaved changes' : item ? 'All changes saved' : ''}</span>
        <div className="ml-auto flex items-center gap-2">
          {live.published && (
            <a href={`/about/${live.slug}`} target="_blank" rel="noopener noreferrer" className="hidden h-10 items-center gap-1.5 rounded-xl px-3 text-[14px] text-slate-600 hover:bg-slate-100 sm:inline-flex">
              <ExternalLink className="h-4 w-4" /> View live
            </a>
          )}
          {live.published ? (
            <>
              <Button onClick={() => save(false)} disabled={saving}>Hide</Button>
              <Button variant="primary" onClick={() => save(true)} loading={saving}>Update</Button>
            </>
          ) : (
            <>
              <Button onClick={() => save(false)} loading={saving}>Save hidden</Button>
              <Button variant="primary" onClick={() => save(true)} disabled={saving}>Publish</Button>
            </>
          )}
        </div>
      </div>

      <div className="grid xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
        <div className="space-y-6 px-4 py-8 sm:px-8 lg:px-10">
          <Card className="space-y-5 p-6">
            <Field label="Title" count={title.length} max={60} hint="Page heading and Google title.">
              {(id) => <input id={id} className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Public Health" />}
            </Field>
            <Field label="Description" count={description.length} max={2000} hint="The first 160 characters also become the Google description.">
              {(id) => <textarea id={id} rows={8} className={inputClass} value={description} onChange={(e) => setDescription(e.target.value)} />}
            </Field>
            <Field label="Image" hint="Wide images work best. JPG, PNG or WebP, up to 5 MB.">
              {() => <FileInput value={image} onChange={setImage} onError={(text) => setNotice({ kind: 'error', text })} />}
            </Field>
            <Field label="Page address" hint={<>rm-consultants.asia/about/<strong className="font-medium text-slate-700">{effectiveSlug || '…'}</strong></>}>
              {(id) => (
                <input
                  id={id}
                  className={inputClass}
                  value={effectiveSlug}
                  onChange={(e) => { setSlugTouched(true); setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-')) }}
                />
              )}
            </Field>
          </Card>
        </div>
        <div className="border-l border-slate-200 bg-slate-100">
          <PreviewPane src="/admin/preview/about" draft={draft} />
        </div>
      </div>
      <Notice notice={notice} onClose={closeNotice} />
    </div>
  )
}
