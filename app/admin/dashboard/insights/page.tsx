'use client'

// Force dynamic rendering — prevents Next.js from statically caching
// the admin shell HTML at build time, which would serve stale JS bundles.
export const dynamic = 'force-dynamic'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {
  LayoutDashboard,
  FileText,
  Image as ImageIcon,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Eye,
  EyeOff,
  GripVertical,
  ChevronUp,
  ChevronDown,
} from 'lucide-react'

interface InsightPost {
  id: string
  title: string
  summary: string
  content: string
  image: string
  slug: string
  published: boolean
  createdAt: string
}

// ── Section types ─────────────────────────────────────────────────────────────

type SectionType = 'paragraph' | 'bullets' | 'numbered'

interface Section {
  id: string
  heading: string       // section title — admin names it freely
  type: SectionType     // how the body renders
  body: string          // raw text — one item per line for lists
}

function newSection(): Section {
  return {
    id: Math.random().toString(36).slice(2),
    heading: '',
    type: 'paragraph',
    body: '',
  }
}

// ── Serialise / deserialise ───────────────────────────────────────────────────

function sectionsToContent(sections: Section[]): string {
  return sections
    .filter((s) => s.heading.trim() || s.body.trim())
    .map((s) => {
      const heading = `# ${s.heading.trim() || 'Section'}`
      let body = ''
      if (s.type === 'bullets') {
        body = s.body
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => (l.startsWith('- ') ? l : `- ${l}`))
          .join('\n')
      } else if (s.type === 'numbered') {
        body = s.body
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l, i) => `${i + 1}. ${l.replace(/^\d+\.\s*/, '')}`)
          .join('\n')
      } else {
        body = s.body.trim()
      }
      return `${heading}\n${body}`
    })
    .join('\n\n')
}

function contentToSections(content: string): Section[] {
  if (!content?.trim()) return [newSection()]

  const rawSections = content.split(/\n(?=# )/)
  const result: Section[] = []

  for (const raw of rawSections) {
    const lines = raw.split('\n')
    const headingLine = lines[0].trim()
    const bodyLines = lines.slice(1).map((l) => l.trim()).filter(Boolean)

    if (!headingLine.startsWith('#')) {
      if (bodyLines.length || headingLine) {
        result.push({
          id: Math.random().toString(36).slice(2),
          heading: '',
          type: 'paragraph',
          body: [headingLine, ...bodyLines].join('\n'),
        })
      }
      continue
    }

    const heading = headingLine.replace(/^#+\s*/, '')

    let type: SectionType = 'paragraph'
    if (bodyLines[0]?.startsWith('- ')) type = 'bullets'
    else if (/^\d+\./.test(bodyLines[0] ?? '')) type = 'numbered'

    const body = bodyLines
      .map((l) => {
        if (type === 'bullets') return l.replace(/^-\s*/, '')
        if (type === 'numbered') return l.replace(/^\d+\.\s*/, '')
        return l
      })
      .join('\n')

    result.push({
      id: Math.random().toString(36).slice(2),
      heading,
      type,
      body,
    })
  }

  return result.length ? result : [newSection()]
}

// ── Labels & placeholders ─────────────────────────────────────────────────────

const TYPE_LABELS: Record<SectionType, string> = {
  paragraph: 'Paragraph',
  bullets: 'Bullet List',
  numbered: 'Numbered List',
}

const TYPE_PLACEHOLDERS: Record<SectionType, string> = {
  paragraph: 'Paste or type your paragraph text here...',
  bullets: 'One item per line:\nFirst finding or point\nSecond finding or point\nThird finding or point',
  numbered: 'One item per line:\nFirst recommendation\nSecond recommendation\nThird recommendation',
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function AdminInsightsPage() {
  const router = useRouter()
  const [posts, setPosts] = useState<InsightPost[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editPost, setEditPost] = useState<InsightPost | null>(null)

  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    image: '',
    slug: '',
    published: true,
  })

  const [sections, setSections] = useState<Section[]>([newSection()])
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

const fetchPosts = useCallback(async () => {
  try {
    const res = await fetch('/api/admin/insights', {
      cache: 'no-store',
      credentials: 'include',
    })

    if (res.ok) {
      return (await res.json()) as InsightPost[]
    }
  } catch {
    // silent
  }

  return null
}, [])

  useEffect(() => {
    let cancelled = false
    fetchPosts().then((data) => {
      if (!cancelled && data) setPosts(data)
      if (!cancelled) setLoading(false)
    })
    return () => { cancelled = true }
  }, [fetchPosts])

  async function refetchPosts() {
    const data = await fetchPosts()
    if (data) setPosts(data)
  }

  function openCreate() {
    setEditPost(null)
    setFormData({ title: '', summary: '', image: '', slug: '', published: true })
    setSections([newSection()])
    setShowModal(true)
  }

  function openEdit(post: InsightPost) {
    setEditPost(post)
    setFormData({ title: post.title, summary: post.summary, image: post.image, slug: post.slug, published: post.published })
    setSections(contentToSections(post.content))
    setShowModal(true)
  }

  // Section helpers
  function addSection() { setSections((prev) => [...prev, newSection()]) }
  function removeSection(id: string) { setSections((prev) => prev.filter((s) => s.id !== id)) }
  function updateSection(id: string, patch: Partial<Section>) {
    setSections((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  }
  function moveSection(id: string, dir: 'up' | 'down') {
    setSections((prev) => {
      const idx = prev.findIndex((s) => s.id === id)
      if (idx === -1) return prev
      const next = [...prev]
      const swapIdx = dir === 'up' ? idx - 1 : idx + 1
      if (swapIdx < 0 || swapIdx >= next.length) return prev
      ;[next[idx], next[swapIdx]] = [next[swapIdx], next[idx]]
      return next
    })
  }

  async function handleDelete(id: string) {
    setPosts((prev) => prev.filter((p) => p.id !== id))
    setDeleteConfirm(null)
    await fetch(`/api/admin/insights/${id}`, { method: 'DELETE' })
  }

  async function handleTogglePublish(post: InsightPost) {
    setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, published: !p.published } : p)))
    await fetch(`/api/admin/insights/${post.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !post.published }),
    })
  }

async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
  const file = e.target.files?.[0]

  if (!file) return

  setUploading(true)

  const fd = new FormData()
  fd.append('file', file)

  try {
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      body: fd,
      credentials: 'include',
    })

    if (res.ok) {
      const data = await res.json()

      setFormData((p) => ({
        ...p,
        image: data.path,
      }))
    } else {
      console.error('Upload failed')
    }
  } catch (error) {
    console.error(error)
  } finally {
    setUploading(false)

    if (e.target) {
      e.target.value = ''
    }
  }
}
  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const content = sectionsToContent(sections)
      const payload = { ...formData, content }
      if (editPost) {
        await fetch(`/api/admin/insights/${editPost.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      } else {
        await fetch('/api/admin/insights', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      }
      setShowModal(false)
      refetchPosts()
    } catch { /* silent */ } finally { setSaving(false) }
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  return (
    <div className="flex min-h-[calc(100vh-5rem)] md:min-h-[calc(100vh-6rem)]">

      {/* Sidebar */}
      <aside className="w-64 bg-[#0B1F3A] text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-lg font-bold">RMCL Admin</h2>
          <p className="text-xs text-white/50 mt-1">Content Management</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Link href="/admin/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
          <Link href="/admin/dashboard/about"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            <ImageIcon className="h-4 w-4" />
            About Section
          </Link>
          <Link href="/admin/dashboard/insights?newui=999"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-white/10 text-white">
            <FileText className="h-4 w-4" />
            Insights
          </Link>
        </nav>
        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-red-500/10 hover:text-red-300 transition-colors w-full">
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-5xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Insights</h1>
              <p className="text-slate-500 text-sm mt-1">Manage insight posts and articles</p>
            </div>
            <button onClick={openCreate}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#1a3361] transition-colors shadow-sm">
              <Plus className="h-4 w-4" />
              New Insight
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12 text-slate-400">Loading...</div>
          ) : posts.length === 0 ? (
            <div className="text-center py-12 text-slate-400">No insights yet. Click &quot;New Insight&quot; to create one.</div>
          ) : (
            <div className="space-y-3">
              {posts.map((post) => (
                <div key={post.id}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${post.published ? 'border-slate-200 bg-white hover:border-slate-300' : 'border-slate-200 bg-slate-50 opacity-70'}`}>
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0 relative">
                    {post.image && <Image src={post.image} alt={post.title} fill className="object-cover" sizes="64px" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-slate-900 truncate">{post.title}</h3>
                      {post.published ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-50 text-green-700 border border-green-200 shrink-0">
                          <Eye className="h-2.5 w-2.5" />Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-500 border border-slate-200 shrink-0">
                          <EyeOff className="h-2.5 w-2.5" />Hidden
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate">{post.summary}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">/insights/{post.slug}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => handleTogglePublish(post)}
                      className={`p-2 rounded-lg transition-colors ${post.published ? 'hover:bg-amber-50 text-slate-500 hover:text-amber-600' : 'hover:bg-green-50 text-slate-500 hover:text-green-600'}`}
                      title={post.published ? 'Unpublish' : 'Publish'}>
                      {post.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    <button onClick={() => openEdit(post)}
                      className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button onClick={() => setDeleteConfirm(post.id)}
                      className="p-2 rounded-lg hover:bg-red-50 text-slate-500 hover:text-red-600 transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Delete Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Delete Insight</h2>
            <p className="text-sm text-slate-500 mb-6">Are you sure? This cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleteConfirm(null)}
                className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors">
                Cancel
              </button>
              <button onClick={() => handleDelete(deleteConfirm)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit/Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[92vh] overflow-y-auto">

            <div className="flex items-center justify-between p-6 border-b border-slate-100 sticky top-0 bg-white z-10">
              <h2 className="text-lg font-semibold text-slate-900">
                {editPost ? 'Edit Insight' : 'New Insight'}
              </h2>
              <button onClick={() => setShowModal(false)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5">

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Title</label>
                <input type="text" value={formData.title}
                  onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                  placeholder="e.g. Drug Use Trends in Bangladesh: Key Findings" required />
              </div>

              {/* Summary */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Summary
                  <span className="ml-2 text-[11px] font-normal text-slate-400">Shown on homepage card</span>
                </label>
                <textarea value={formData.summary}
                  onChange={(e) => setFormData((p) => ({ ...p, summary: e.target.value }))}
                  rows={2}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                  placeholder="One or two sentences summarising the insight." required />
              </div>

              {/* ── Dynamic Section Builder ── */}
              <div className="border-t border-slate-100 pt-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">Content Sections</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Add as many sections as needed. Name each one freely — e.g. Overview, Key Findings, Recommendations, Conclusion…
                    </p>
                  </div>
                  <button type="button" onClick={addSection}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold
                               text-[#1E90FF] border border-[#1E90FF]/30 hover:bg-[#1E90FF]/5 transition-colors">
                    <Plus className="h-3.5 w-3.5" />Add Section
                  </button>
                </div>

                <div className="space-y-4">
                  {sections.map((section, idx) => (
                    <div key={section.id} className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">

                      {/* Section header row */}
                      <div className="flex items-center gap-2 px-3 py-2.5 bg-white border-b border-slate-200">
                        {/* Reorder controls */}
                        <div className="flex flex-col gap-0.5 shrink-0">
                          <button type="button" onClick={() => moveSection(section.id, 'up')}
                            disabled={idx === 0}
                            className="p-0.5 rounded text-slate-300 hover:text-slate-500 disabled:opacity-20 transition-colors">
                            <ChevronUp className="h-3.5 w-3.5" />
                          </button>
                          <GripVertical className="h-3.5 w-3.5 text-slate-300 mx-auto" />
                          <button type="button" onClick={() => moveSection(section.id, 'down')}
                            disabled={idx === sections.length - 1}
                            className="p-0.5 rounded text-slate-300 hover:text-slate-500 disabled:opacity-20 transition-colors">
                            <ChevronDown className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {/* Section name */}
                        <input type="text" value={section.heading}
                          onChange={(e) => updateSection(section.id, { heading: e.target.value })}
                          placeholder="Section name (e.g. Overview, Key Findings, Recommendations…)"
                          className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium
                                     focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]
                                     placeholder:text-slate-300" />

                        {/* Content type */}
                        <select value={section.type}
                          onChange={(e) => updateSection(section.id, { type: e.target.value as SectionType })}
                          className="px-2 py-1.5 rounded-lg border border-slate-200 text-[12px] text-slate-600
                                     focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]
                                     bg-white shrink-0">
                          {(Object.keys(TYPE_LABELS) as SectionType[]).map((t) => (
                            <option key={t} value={t}>{TYPE_LABELS[t]}</option>
                          ))}
                        </select>

                        {/* Remove */}
                        <button type="button" onClick={() => removeSection(section.id)}
                          disabled={sections.length === 1}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 disabled:opacity-20 transition-colors shrink-0">
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Section body */}
                      <div className="p-3">
                        {section.type !== 'paragraph' && (
                          <p className="text-[11px] text-slate-400 mb-1.5">
                            {section.type === 'bullets'
                              ? 'One bullet point per line — dashes added automatically'
                              : 'One numbered item per line — numbers added automatically'}
                          </p>
                        )}
                        <textarea value={section.body}
                          onChange={(e) => updateSection(section.id, { body: e.target.value })}
                          rows={section.type === 'paragraph' ? 4 : 5}
                          placeholder={TYPE_PLACEHOLDERS[section.type]}
                          className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm bg-white
                                     focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF] resize-y" />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add section (bottom) */}
                <button type="button" onClick={addSection}
                  className="mt-3 w-full py-2.5 rounded-xl border border-dashed border-slate-300
                             text-[12px] font-medium text-slate-400 hover:border-[#1E90FF]/50
                             hover:text-[#1E90FF] transition-colors">
                  + Add another section
                </button>
              </div>

              {/* Slug, Image, Publish */}
              <div className="border-t border-slate-100 pt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Slug</label>
                  <input type="text" value={formData.slug}
                    onChange={(e) => setFormData((p) => ({ ...p, slug: e.target.value }))}
                    placeholder="Auto-generated from title if empty"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Image</label>
                  <div className="flex items-center gap-3">
                    <input type="text" value={formData.image}
                      onChange={(e) => setFormData((p) => ({ ...p, image: e.target.value }))}
                      placeholder="/uploads/filename.png"
                      className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]" />
                    <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors">
                      <Upload className="h-4 w-4" />
                      {uploading ? 'Uploading…' : 'Upload'}
                      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleUpload} className="hidden" />
                    </label>
                  </div>
                  {formData.image && (
                    <div className="mt-3 w-24 h-24 rounded-lg overflow-hidden bg-slate-100 relative">
                      <Image src={formData.image} alt="Preview" fill className="object-cover" sizes="96px" />
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <input type="checkbox" id="insight-published" checked={formData.published}
                    onChange={(e) => setFormData((p) => ({ ...p, published: e.target.checked }))}
                    className="w-4 h-4 rounded border-slate-300 text-[#1E90FF] focus:ring-[#1E90FF]/30" />
                  <label htmlFor="insight-published" className="text-sm font-medium text-slate-700 cursor-pointer">
                    Published — visible on the public website
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={saving}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#1a3361] disabled:opacity-50 transition-colors">
                  {saving ? 'Saving…' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
