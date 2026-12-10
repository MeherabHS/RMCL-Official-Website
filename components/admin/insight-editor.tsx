'use client'

/**
 * Insight editor: post details, a block-based body editor and a live preview that renders
 * the real public page (via /admin/preview/insight), so editors see exactly what will publish.
 */
import { useCallback, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowDown, ArrowLeft, ArrowUp, Bold, Columns2, ExternalLink, FileDown, Heading1, Heading2, Image as ImageIcon,
  Link2, List, ListOrdered, Minus, Monitor, PenLine, Pilcrow, Plus, Quote, Table2, Trash2,
} from 'lucide-react'
import { parseContent, serializeContent, type Block, type BlockType } from '@/lib/insight-content'
import { PreviewPane } from '@/components/admin/preview-pane'
import { generateSlug } from '@/lib/slug'
import {
  api, Button, Card, Field, FileInput, inputClass, Notice, StatusBadge, useUnsavedGuard, type NoticeState,
} from '@/components/admin/ui'

export type InsightPost = {
  id: string
  title: string
  summary: string
  content: string
  image: string
  slug: string
  published: boolean
  createdAt: string
  updatedAt: string
}

type EditorBlock = Block & { id: string }

const uid = () => Math.random().toString(36).slice(2, 10)
const DEFAULT_PLACEHOLDER_IMAGE = '/assets/img1.png' // what the API stores when no cover is uploaded

const BLOCK_MENU: { type: BlockType; label: string; icon: typeof Pilcrow }[] = [
  { type: 'h1', label: 'Section title', icon: Heading1 },
  { type: 'h2', label: 'Sub-heading', icon: Heading2 },
  { type: 'p', label: 'Paragraph', icon: Pilcrow },
  { type: 'ul', label: 'Bullet list', icon: List },
  { type: 'ol', label: 'Numbered list', icon: ListOrdered },
  { type: 'img', label: 'Image', icon: ImageIcon },
  { type: 'table', label: 'Table', icon: Table2 },
  { type: 'file', label: 'PDF download', icon: FileDown },
  { type: 'blockquote', label: 'Note', icon: Quote },
  { type: 'hr', label: 'Divider', icon: Minus },
]
const LABEL = Object.fromEntries(BLOCK_MENU.map((b) => [b.type, b.label])) as Record<BlockType, string>
LABEL.h3 = 'Small label'

function emptyBlock(type: BlockType): EditorBlock {
  const id = uid()
  switch (type) {
    case 'ul':
    case 'ol': return { id, type, items: [''] }
    case 'hr': return { id, type }
    case 'img': return { id, type, src: '', alt: '' }
    case 'file': return { id, type, href: '', label: '' }
    case 'table': return { id, type, rows: [['', ''], ['', '']] }
    default: return { id, type, text: '' }
  }
}

function blocksFromContent(content: string): EditorBlock[] {
  const parsed = parseContent(content)
  return parsed.length ? parsed.map((b) => ({ ...b, id: uid() })) : [emptyBlock('h1'), emptyBlock('p')]
}

const stripIds = (blocks: EditorBlock[]): Block[] => blocks.map(({ id: _id, ...b }) => b as Block)

// ── Main editor ───────────────────────────────────────────────────────────────

export function InsightEditor({ post }: { post: InsightPost | null }) {
  const router = useRouter()
  const [title, setTitle] = useState(post?.title ?? '')
  const [summary, setSummary] = useState(post?.summary ?? '')
  const [image, setImage] = useState(post?.image === DEFAULT_PLACEHOLDER_IMAGE ? '' : (post?.image ?? ''))
  const [slug, setSlug] = useState(post?.slug ?? '')
  const [slugTouched, setSlugTouched] = useState(Boolean(post))
  const [published, setPublished] = useState(post?.published ?? false)
  const [blocks, setBlocks] = useState<EditorBlock[]>(() => blocksFromContent(post?.content ?? ''))
  const [view, setView] = useState<'split' | 'edit' | 'preview'>('split')
  // What is on the website right now (changes only when a save succeeds)
  const [live, setLive] = useState({ published: post?.published ?? false, slug: post?.slug ?? '' })
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState<NoticeState>(null)

  const content = useMemo(() => serializeContent(stripIds(blocks)), [blocks])
  const effectiveSlug = slugTouched ? slug : generateSlug(title)
  const snapshot = JSON.stringify({ title, summary, image, slug: effectiveSlug, published, content })
  const [savedSnapshot, setSavedSnapshot] = useState(() => (post ? snapshot : ''))
  const dirty = snapshot !== savedSnapshot && (Boolean(post) || Boolean(title || summary || content))
  useUnsavedGuard(dirty)

  const closeNotice = useCallback(() => setNotice(null), [])
  const fail = useCallback((text: string) => setNotice({ kind: 'error', text }), [])

  const update = (id: string, patch: Partial<Block>) =>
    setBlocks((bs) => bs.map((b) => (b.id === id ? ({ ...b, ...patch } as EditorBlock) : b)))
  const insertAt = (index: number, type: BlockType) =>
    setBlocks((bs) => [...bs.slice(0, index), emptyBlock(type), ...bs.slice(index)])
  const remove = (id: string) => setBlocks((bs) => bs.filter((b) => b.id !== id))
  const move = (index: number, dir: -1 | 1) =>
    setBlocks((bs) => {
      const j = index + dir
      if (j < 0 || j >= bs.length) return bs
      const next = [...bs]
      ;[next[index], next[j]] = [next[j], next[index]]
      return next
    })

  async function save(publish = published) {
    const problems = [
      !title.trim() && 'a title',
      !summary.trim() && 'a summary',
      !content.trim() && 'some content',
      !effectiveSlug && 'a page address',
    ].filter(Boolean)
    if (problems.length) return fail(`Add ${problems.join(', ')} before saving.`)

    setSaving(true)
    try {
      const body = { title: title.trim(), summary: summary.trim(), content, image, slug: effectiveSlug, published: publish }
      const saved = post
        ? await api<InsightPost>(`/api/admin/insights/${post.id}`, { method: 'PUT', json: body })
        : await api<InsightPost>('/api/admin/insights', { method: 'POST', json: body })
      setLive({ published: saved.published, slug: saved.slug })
      setTitle(saved.title)
      setSummary(saved.summary)
      setPublished(saved.published)
      setSlug(saved.slug)
      setSlugTouched(true)
      setSavedSnapshot(JSON.stringify({ title: saved.title, summary: saved.summary, image, slug: saved.slug, published: saved.published, content }))
      setNotice({ kind: 'success', text: saved.published ? 'Saved and live on the website.' : 'Draft saved. It is not visible on the website.' })
      if (!post) router.replace(`/admin/dashboard/insights/${saved.id}`)
    } catch (e) {
      fail(e instanceof Error ? e.message : 'Could not save.')
    } finally {
      setSaving(false)
    }
  }

  const draft = { title, summary, content, image, slug: effectiveSlug }

  return (
    <div className="-mx-4 -my-8 sm:-mx-8 lg:-mx-10">
      {/* Top bar */}
      <div className="sticky top-14 z-20 flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-8 lg:top-0 lg:px-10">
        <Link href="/admin/dashboard/insights" className="inline-flex items-center gap-1.5 text-[13px] text-slate-500 hover:text-slate-800">
          <ArrowLeft className="h-4 w-4" /> Insights
        </Link>
        <span className="text-slate-300">/</span>
        <span className="min-w-0 max-w-[40ch] truncate text-[14px] font-medium text-slate-800">{title || 'New insight'}</span>
        {post && <StatusBadge published={live.published} />}
        <span className={`text-[12.5px] ${dirty ? 'text-amber-600' : 'text-slate-400'}`}>{dirty ? 'Unsaved changes' : post ? 'All changes saved' : ''}</span>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden rounded-xl border border-slate-200 p-0.5 md:flex" role="group" aria-label="Layout">
            {([['edit', PenLine, 'Editor'], ['split', Columns2, 'Split'], ['preview', Monitor, 'Preview']] as const).map(([v, Icon, label]) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[13px] ${view === v ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </div>
          {live.published && (
            <a href={`/insights/${live.slug}`} target="_blank" rel="noopener noreferrer" className="hidden h-10 items-center gap-1.5 rounded-xl px-3 text-[14px] text-slate-600 hover:bg-slate-100 sm:inline-flex">
              <ExternalLink className="h-4 w-4" /> View live
            </a>
          )}
          {live.published ? (
            <>
              <Button onClick={() => save(false)} disabled={saving}>Unpublish</Button>
              <Button variant="primary" onClick={() => save(true)} loading={saving}>{live.published ? 'Update' : 'Publish'}</Button>
            </>
          ) : (
            <>
              <Button onClick={() => save(false)} loading={saving}>Save draft</Button>
              <Button variant="primary" onClick={() => save(true)} disabled={saving}>Publish</Button>
            </>
          )}
        </div>
      </div>

      {/* Mobile: switch between editing and previewing */}
      <div className="flex gap-1 border-b border-slate-200 bg-white px-4 py-2 md:hidden">
        {(['edit', 'preview'] as const).map((v) => (
          <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v || (v === 'edit' && view === 'split')}
            className={`flex-1 rounded-lg py-1.5 text-[13px] font-medium ${view === v || (v === 'edit' && view === 'split') ? 'bg-slate-900 text-white' : 'text-slate-600'}`}>
            {v === 'edit' ? 'Edit' : 'Preview'}
          </button>
        ))}
      </div>

      <div className={`grid ${view === 'split' ? 'xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]' : ''}`}>
        {view !== 'preview' && (
          <div className={`space-y-6 px-4 py-8 sm:px-8 lg:px-10 ${view === 'edit' ? 'mx-auto w-full max-w-3xl' : ''}`}>
            <Card className="space-y-5 p-6">
              <Field label="Title" count={title.length} max={60} hint="The page heading and the title in Google results. Under 60 characters shows in full.">
                {(id) => <input id={id} className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Drug Use Trends in Bangladesh: Key Findings" />}
              </Field>
              <Field label="Summary" count={summary.length} max={160} hint="Shown under the heading, on the Insights list and as the Google description.">
                {(id) => <textarea id={id} rows={3} className={inputClass} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="One or two sentences on what the study found." />}
              </Field>
              <Field label="Cover image" hint="Shown at the top of the post and when the link is shared. JPG, PNG or WebP, up to 5 MB.">
                {() => <FileInput value={image} onChange={setImage} onError={fail} />}
              </Field>
            </Card>

            <div>
              <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-slate-500">Content</h2>
              <div className="space-y-2">
                <AddBlock onAdd={(t) => insertAt(0, t)} compact />
                {blocks.map((b, i) => (
                  <div key={b.id}>
                    <BlockCard
                      block={b}
                      first={i === 0}
                      last={i === blocks.length - 1}
                      onChange={(patch) => update(b.id, patch)}
                      onMove={(d) => move(i, d)}
                      onRemove={() => remove(b.id)}
                      onError={fail}
                    />
                    <AddBlock onAdd={(t) => insertAt(i + 1, t)} compact={i !== blocks.length - 1} />
                  </div>
                ))}
              </div>
            </div>

            <Card className="space-y-5 p-6">
              <h2 className="text-[15px] font-semibold text-slate-900">Publishing &amp; search</h2>
              <Field label="Page address" hint={<>rm-consultants.asia/insights/<strong className="font-medium text-slate-700">{effectiveSlug || '…'}</strong>{live.published && effectiveSlug !== live.slug && ' · Changing this breaks links people already shared.'}</>}>
                {(id) => (
                  <input
                    id={id}
                    className={inputClass}
                    value={effectiveSlug}
                    onChange={(e) => { setSlugTouched(true); setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-')) }}
                  />
                )}
              </Field>
              <div>
                <p className="mb-2 text-[13px] font-medium text-slate-700">Google preview</p>
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-[12.5px] text-slate-500">rm-consultants.asia › insights › {effectiveSlug || '…'}</p>
                  <p className="mt-1 truncate text-[18px] leading-snug text-[#1a0dab]">{(title || 'Post title') + ' | RMCL'}</p>
                  <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-slate-600">{summary || 'Your summary appears here as the description.'}</p>
                </div>
              </div>
              <p className="text-[13px] text-slate-500">
                {live.published ? 'This post is live. “Update” saves your changes to the website; “Unpublish” hides it.' : 'Drafts stay hidden until you press “Publish”.'}
              </p>
            </Card>
          </div>
        )}

        {view !== 'edit' && (
          <div className={`${view === 'split' ? 'hidden xl:block' : ''} border-l border-slate-200 bg-slate-100`}>
            <PreviewPane src="/admin/preview/insight" draft={draft} />
          </div>
        )}
      </div>

      <Notice notice={notice} onClose={closeNotice} />
    </div>
  )
}

// ── Blocks ────────────────────────────────────────────────────────────────────

function AddBlock({ onAdd, compact }: { onAdd: (t: BlockType) => void; compact?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`group relative flex justify-center ${compact ? 'h-4' : 'py-2'}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`z-10 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-[12.5px] font-medium text-slate-600 shadow-sm hover:border-[#3A8DCC] hover:text-[#3A8DCC]
          ${compact ? 'h-7 -translate-y-1.5 opacity-0 focus-visible:opacity-100 group-hover:opacity-100' : 'h-9'} ${open ? 'opacity-100' : ''}`}
      >
        <Plus className="h-3.5 w-3.5" /> Add block
      </button>
      {open && (
        <div className="absolute top-full z-20 mt-1 grid w-[min(100%,26rem)] grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
          {BLOCK_MENU.map(({ type, label, icon: Icon }) => (
            <button
              key={type}
              type="button"
              onClick={() => { onAdd(type); setOpen(false) }}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13.5px] text-slate-700 hover:bg-slate-50"
            >
              <Icon className="h-4 w-4 text-slate-400" /> {label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function BlockCard({
  block, first, last, onChange, onMove, onRemove, onError,
}: {
  block: EditorBlock
  first: boolean
  last: boolean
  onChange: (patch: Partial<Block>) => void
  onMove: (d: -1 | 1) => void
  onRemove: () => void
  onError: (m: string) => void
}) {
  const iconBtn = 'rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30 disabled:hover:bg-transparent'
  return (
    <Card className="p-4">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-400">{LABEL[block.type]}</span>
        <div className="flex items-center">
          <button type="button" className={iconBtn} onClick={() => onMove(-1)} disabled={first} aria-label="Move up"><ArrowUp className="h-4 w-4" /></button>
          <button type="button" className={iconBtn} onClick={() => onMove(1)} disabled={last} aria-label="Move down"><ArrowDown className="h-4 w-4" /></button>
          <button type="button" className={`${iconBtn} hover:!text-red-600`} onClick={onRemove} aria-label="Remove block"><Trash2 className="h-4 w-4" /></button>
        </div>
      </div>
      <BlockBody block={block} onChange={onChange} onError={onError} />
    </Card>
  )
}

function BlockBody({ block, onChange, onError }: { block: EditorBlock; onChange: (p: Partial<Block>) => void; onError: (m: string) => void }) {
  switch (block.type) {
    case 'h1':
    case 'h2':
    case 'h3':
      return (
        <input
          aria-label={LABEL[block.type]}
          className={`${inputClass} ${block.type === 'h1' ? 'text-[16px] font-semibold' : 'font-medium'}`}
          value={block.text}
          onChange={(e) => onChange({ text: e.target.value })}
          placeholder={block.type === 'h1' ? 'e.g. Key Findings' : 'Sub-heading'}
        />
      )
    case 'p':
    case 'blockquote':
      return (
        <RichText
          label={LABEL[block.type]}
          value={block.text}
          onChange={(text) => onChange({ text })}
          rows={block.type === 'p' ? 4 : 2}
          placeholder={block.type === 'p' ? 'Write or paste a paragraph…' : 'A short note to highlight'}
        />
      )
    case 'ul':
    case 'ol':
      return (
        <RichText
          label={LABEL[block.type]}
          value={block.items.join('\n')}
          onChange={(v) => onChange({ items: v.split('\n') })}
          rows={Math.max(3, block.items.length + 1)}
          placeholder={'One item per line\nSecond item\nThird item'}
          hint="One item per line."
        />
      )
    case 'hr':
      return <div className="h-px bg-slate-200" />
    case 'img':
      return (
        <div className="space-y-3">
          <FileInput value={block.src} onChange={(src) => onChange({ src })} onError={onError} />
          <input
            aria-label="Image caption"
            className={inputClass}
            value={block.alt}
            onChange={(e) => onChange({ alt: e.target.value })}
            placeholder="Caption: describe the image (also read out to blind visitors)"
          />
        </div>
      )
    case 'file':
      return (
        <div className="space-y-3">
          <FileInput value={block.href} onChange={(href) => onChange({ href })} accept="application/pdf" label="Upload PDF" onError={onError} />
          <input
            aria-label="Download label"
            className={inputClass}
            value={block.label}
            onChange={(e) => onChange({ label: e.target.value })}
            placeholder="Link text, e.g. Download the full report (PDF)"
          />
        </div>
      )
    case 'table':
      return <TableEditor rows={block.rows} onChange={(rows) => onChange({ rows })} />
  }
}

/** Textarea with Bold and Link buttons that wrap the selection in the post's Markdown syntax. */
function RichText({
  label, value, onChange, rows, placeholder, hint,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  rows: number
  placeholder: string
  hint?: string
}) {
  const ref = useRef<HTMLTextAreaElement>(null)

  function wrap(kind: 'bold' | 'link') {
    const el = ref.current
    if (!el) return
    const { selectionStart: s, selectionEnd: e } = el
    const selected = value.slice(s, e) || (kind === 'bold' ? 'bold text' : 'link text')
    let insert = `**${selected}**`
    if (kind === 'link') {
      const url = window.prompt('Link address (https://… or a page on this site such as /contact)')?.trim()
      if (!url) return
      if (!/^(https?:\/\/|mailto:|\/(?!\/))/i.test(url)) return window.alert('Use a full address starting with https:// or a site path starting with /')
      insert = `[${selected}](${url})`
    }
    onChange(value.slice(0, s) + insert + value.slice(e))
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s, s + insert.length) })
  }

  const tool = 'inline-flex h-7 items-center gap-1 rounded-md px-2 text-[12.5px] text-slate-600 hover:bg-slate-100'
  return (
    <div>
      <div className="mb-1.5 flex gap-1">
        <button type="button" className={tool} onClick={() => wrap('bold')}><Bold className="h-3.5 w-3.5" /> Bold</button>
        <button type="button" className={tool} onClick={() => wrap('link')}><Link2 className="h-3.5 w-3.5" /> Link</button>
      </div>
      <textarea ref={ref} aria-label={label} rows={rows} className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      {hint && <p className="mt-1 text-[12px] text-slate-400">{hint}</p>}
    </div>
  )
}

function TableEditor({ rows, onChange }: { rows: string[][]; onChange: (r: string[][]) => void }) {
  const cols = Math.max(1, ...rows.map((r) => r.length))
  const grid = rows.map((r) => Array.from({ length: cols }, (_, i) => r[i] ?? ''))
  const set = (ri: number, ci: number, v: string) => onChange(grid.map((r, i) => (i === ri ? r.map((c, j) => (j === ci ? v : c)) : r)))
  const small = 'inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-[12.5px] text-slate-600 hover:bg-slate-50 disabled:opacity-40'

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-1">
          <tbody>
            {grid.map((r, ri) => (
              <tr key={ri}>
                {r.map((c, ci) => (
                  <td key={ci} className="min-w-[8rem]">
                    <input
                      aria-label={`${ri === 0 ? 'Header' : `Row ${ri}`}, column ${ci + 1}`}
                      className={`${inputClass} py-2 ${ri === 0 ? 'bg-[#F4F9FF] font-semibold' : ''}`}
                      value={c}
                      onChange={(e) => set(ri, ci, e.target.value)}
                      placeholder={ri === 0 ? 'Column heading' : ''}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <button type="button" className={small} onClick={() => onChange([...grid, Array(cols).fill('')])}><Plus className="h-3.5 w-3.5" /> Row</button>
        <button type="button" className={small} onClick={() => onChange(grid.map((r) => [...r, '']))}><Plus className="h-3.5 w-3.5" /> Column</button>
        <button type="button" className={small} disabled={grid.length <= 2} onClick={() => onChange(grid.slice(0, -1))}><Minus className="h-3.5 w-3.5" /> Row</button>
        <button type="button" className={small} disabled={cols <= 1} onClick={() => onChange(grid.map((r) => r.slice(0, -1)))}><Minus className="h-3.5 w-3.5" /> Column</button>
      </div>
      <p className="mt-1.5 text-[12px] text-slate-400">The first row is the table heading.</p>
    </div>
  )
}
