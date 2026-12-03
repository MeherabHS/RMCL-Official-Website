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
  Users,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Eye,
  EyeOff,
  ChevronUp,
  ChevronDown,
  GripVertical,
} from 'lucide-react'

interface AboutItem {
  id: string
  title: string
  description: string
  image: string
  slug: string
  order: number
  published: boolean
  createdAt: string
}

export default function AdminAboutPage() {
  const router = useRouter()
  const [items, setItems] = useState<AboutItem[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState<AboutItem | null>(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    slug: '',
    order: 0,
    published: true,
  })
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const fetchItems = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/about')
      if (res.ok) return (await res.json()) as AboutItem[]
    } catch { /* silent */ }
    return null
  }, [])

  useEffect(() => {
    let cancelled = false
    fetchItems().then((data) => {
      if (!cancelled && data) setItems(data)
      if (!cancelled) setLoading(false)
    })
    return () => { cancelled = true }
  }, [fetchItems])

  async function refetchItems() {
    const data = await fetchItems()
    if (data) setItems(data)
  }

  function openCreate() {
    setEditItem(null)
    const nextOrder = items.length > 0 ? Math.max(...items.map((i) => i.order)) + 1 : 1
    setFormData({ title: '', description: '', image: '', slug: '', order: nextOrder, published: true })
    setShowModal(true)
  }

  function openEdit(item: AboutItem) {
    setEditItem(item)
    setFormData({
      title: item.title,
      description: item.description,
      image: item.image,
      slug: item.slug,
      order: item.order,
      published: item.published,
    })
    setShowModal(true)
  }

  async function handleDelete(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id))
    setDeleteConfirm(null)
    await fetch(`/api/admin/about/${id}`, { method: 'DELETE' })
  }

  async function handleTogglePublish(item: AboutItem) {
    setItems((prev) => prev.map((i) => i.id === item.id ? { ...i, published: !i.published } : i))
    await fetch(`/api/admin/about/${item.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !item.published }),
    })
  }

  async function handleReorder(id: string, direction: 'up' | 'down') {
    const idx = items.findIndex((i) => i.id === id)
    if (idx === -1) return
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1
    if (swapIdx < 0 || swapIdx >= items.length) return

    const currentItem = items[idx]
    const swapItem = items[swapIdx]

    // Optimistic UI update
    const reordered = [...items]
    reordered[idx] = { ...currentItem, order: swapItem.order }
    reordered[swapIdx] = { ...swapItem, order: currentItem.order }
    reordered.sort((a, b) => a.order - b.order)
    setItems(reordered)

    await Promise.all([
      fetch(`/api/admin/about/${currentItem.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: swapItem.order }),
      }),
      fetch(`/api/admin/about/${swapItem.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: currentItem.order }),
      }),
    ])
    refetchItems()
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const fd = new FormData()
    fd.append('file', file)
    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd })
      if (res.ok) {
        const data = await res.json()
        setFormData((p) => ({ ...p, image: data.path }))
      }
    } catch { /* silent */ } finally { setUploading(false) }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      if (editItem) {
        await fetch(`/api/admin/about/${editItem.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
      } else {
        await fetch('/api/admin/about', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
      }
      setShowModal(false)
      refetchItems()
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
            <LayoutDashboard className="h-4 w-4" />Dashboard
          </Link>
          <Link href="/admin/dashboard/about"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-white/10 text-white">
            <ImageIcon className="h-4 w-4" />About Section
          </Link>
          <Link href="/admin/dashboard/insights?newui=999"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            <FileText className="h-4 w-4" />Insights
          </Link>
          <Link href="/admin/dashboard/team"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            <Users className="h-4 w-4" />Team
          </Link>
        </nav>
        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-red-500/10 hover:text-red-300 transition-colors w-full">
            <LogOut className="h-4 w-4" />Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-5xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">About Section</h1>
              <p className="text-slate-500 text-sm mt-1">Manage sector tiles displayed on the homepage About section</p>
            </div>
            <button onClick={openCreate}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#1a3361] transition-colors shadow-sm">
              <Plus className="h-4 w-4" />New Card
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12 text-slate-400">Loading...</div>
          ) : items.length === 0 ? (
            <div className="text-center py-12 text-slate-400">No about items yet. Click &quot;New Card&quot; to create one.</div>
          ) : (
            <div className="space-y-3">
              {items.map((item, idx) => (
                <div key={item.id}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${item.published ? 'border-slate-200 bg-white hover:border-slate-300' : 'border-slate-200 bg-slate-50 opacity-70'}`}>

                  {/* Reorder controls */}
                  <div className="flex flex-col gap-0.5 shrink-0">
                    <button onClick={() => handleReorder(item.id, 'up')} disabled={idx === 0}
                      className="p-1 rounded text-slate-300 hover:text-slate-500 disabled:opacity-20 transition-colors"
                      title="Move up">
                      <ChevronUp className="h-3.5 w-3.5" />
                    </button>
                    <GripVertical className="h-3.5 w-3.5 text-slate-300 mx-auto" />
                    <button onClick={() => handleReorder(item.id, 'down')} disabled={idx === items.length - 1}
                      className="p-1 rounded text-slate-300 hover:text-slate-500 disabled:opacity-20 transition-colors"
                      title="Move down">
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Image thumbnail */}
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0 relative">
                    {item.image && (
                      <Image src={item.image} alt={item.title} fill className="object-cover" sizes="64px" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-slate-900 truncate">{item.title}</h3>
                      {item.published ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-50 text-green-700 border border-green-200 shrink-0">
                          <Eye className="h-2.5 w-2.5" />Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-500 border border-slate-200 shrink-0">
                          <EyeOff className="h-2.5 w-2.5" />Hidden
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate">{item.description}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">/about/{item.slug} • Order: {item.order}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => handleTogglePublish(item)}
                      className={`p-2 rounded-lg transition-colors ${item.published ? 'hover:bg-amber-50 text-slate-500 hover:text-amber-600' : 'hover:bg-green-50 text-slate-500 hover:text-green-600'}`}
                      title={item.published ? 'Unpublish' : 'Publish'}>
                      {item.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    <button onClick={() => openEdit(item)}
                      className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button onClick={() => setDeleteConfirm(item.id)}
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
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Delete About Card</h2>
            <p className="text-sm text-slate-500 mb-6">Are you sure you want to permanently delete this item? This cannot be undone.</p>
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

            {/* Sticky header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-100 sticky top-0 bg-white z-10">
              <h2 className="text-lg font-semibold text-slate-900">
                {editItem ? 'Edit About Card' : 'New About Card'}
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
                  placeholder="e.g. Public Health" required />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Description
                  <span className="ml-2 text-[11px] font-normal text-slate-400">Shown on the homepage tile</span>
                </label>
                <textarea value={formData.description}
                  onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                  placeholder="Brief description of this sector or area of work"
                  required />
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Slug</label>
                <input type="text" value={formData.slug}
                  onChange={(e) => setFormData((p) => ({ ...p, slug: e.target.value }))}
                  placeholder="Auto-generated from title if empty"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]" />
              </div>

              {/* Order */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Display Order
                  <span className="ml-2 text-[11px] font-normal text-slate-400">Lower numbers appear first</span>
                </label>
                <input type="number" value={formData.order}
                  onChange={(e) => setFormData((p) => ({ ...p, order: parseInt(e.target.value) || 0 }))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                  min={1} />
              </div>

              {/* Image */}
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

              {/* Publish toggle */}
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <input type="checkbox" id="about-published" checked={formData.published}
                  onChange={(e) => setFormData((p) => ({ ...p, published: e.target.checked }))}
                  className="w-4 h-4 rounded border-slate-300 text-[#1E90FF] focus:ring-[#1E90FF]/30" />
                <label htmlFor="about-published" className="text-sm font-medium text-slate-700 cursor-pointer">
                  Published — visible on the public website
                </label>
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
