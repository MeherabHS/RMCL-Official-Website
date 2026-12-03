'use client'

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
  Star,
} from 'lucide-react'

interface TeamMember {
  id: string
  name: string
  role: string
  department: string
  profileTag: string | null
  imageUrl: string
  bio: string
  expertise: string
  linkedinUrl: string | null
  email: string | null
  phone: string | null
  sortOrder: number
  featured: boolean
  active: boolean
}

const emptyForm = (): Omit<TeamMember, 'id'> => ({
  name: '',
  role: '',
  department: '',
  profileTag: '',
  imageUrl: '',
  bio: '',
  expertise: '',
  linkedinUrl: '',
  email: '',
  phone: '',
  sortOrder: 0,
  featured: false,
  active: true,
})

export default function AdminTeamPage() {
  const router = useRouter()
  const [members, setMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editMember, setEditMember] = useState<TeamMember | null>(null)
  const [formData, setFormData] = useState(emptyForm())
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const fetchMembers = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/team')
      if (res.ok) return (await res.json()) as TeamMember[]
    } catch { /* silent */ }
    return null
  }, [])

  useEffect(() => {
    let cancelled = false
    fetchMembers().then((data) => {
      if (!cancelled && data) setMembers(data)
      if (!cancelled) setLoading(false)
    })
    return () => { cancelled = true }
  }, [fetchMembers])

  async function refetch() {
    const data = await fetchMembers()
    if (data) setMembers(data)
  }

  function openCreate() {
    setEditMember(null)
    const nextOrder = members.length > 0 ? Math.max(...members.map((m) => m.sortOrder)) + 1 : 1
    setFormData({ ...emptyForm(), sortOrder: nextOrder })
    setShowModal(true)
  }

  function openEdit(member: TeamMember) {
    setEditMember(member)
    setFormData({
      name: member.name,
      role: member.role,
      department: member.department,
      profileTag: member.profileTag ?? '',
      imageUrl: member.imageUrl,
      bio: member.bio,
      expertise: member.expertise,
      linkedinUrl: member.linkedinUrl ?? '',
      email: member.email ?? '',
      phone: member.phone ?? '',
      sortOrder: member.sortOrder,
      featured: member.featured,
      active: member.active,
    })
    setShowModal(true)
  }

  async function handleDelete(id: string) {
    setMembers((prev) => prev.filter((m) => m.id !== id))
    setDeleteConfirm(null)
    await fetch(`/api/admin/team/${id}`, { method: 'DELETE' })
  }

  async function handleToggleActive(member: TeamMember) {
    setMembers((prev) => prev.map((m) => m.id === member.id ? { ...m, active: !m.active } : m))
    await fetch(`/api/admin/team/${member.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !member.active }),
    })
  }

  async function handleReorder(id: string, direction: 'up' | 'down') {
    const idx = members.findIndex((m) => m.id === id)
    if (idx === -1) return
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1
    if (swapIdx < 0 || swapIdx >= members.length) return

    const cur = members[idx]
    const swap = members[swapIdx]

    const reordered = [...members]
    reordered[idx] = { ...cur, sortOrder: swap.sortOrder }
    reordered[swapIdx] = { ...swap, sortOrder: cur.sortOrder }
    reordered.sort((a, b) => a.sortOrder - b.sortOrder)
    setMembers(reordered)

    await Promise.all([
      fetch(`/api/admin/team/${cur.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sortOrder: swap.sortOrder }),
      }),
      fetch(`/api/admin/team/${swap.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sortOrder: cur.sortOrder }),
      }),
    ])
    refetch()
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
        setFormData((p) => ({ ...p, imageUrl: data.path }))
      }
    } catch { /* silent */ } finally { setUploading(false) }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = {
        ...formData,
        profileTag: formData.profileTag || null,
        linkedinUrl: formData.linkedinUrl || null,
        email: formData.email || null,
        phone: formData.phone || null,
      }
      if (editMember) {
        await fetch(`/api/admin/team/${editMember.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      } else {
        await fetch('/api/admin/team', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      }
      setShowModal(false)
      refetch()
    } catch { /* silent */ } finally { setSaving(false) }
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  const set = (key: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((p) => ({ ...p, [key]: e.target.value }))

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
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            <ImageIcon className="h-4 w-4" />About Section
          </Link>
          <Link href="/admin/dashboard/insights?newui=999"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors">
            <FileText className="h-4 w-4" />Insights
          </Link>
          <Link href="/admin/dashboard/team"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-white/10 text-white">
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
              <h1 className="text-2xl font-bold text-slate-900">Team</h1>
              <p className="text-slate-500 text-sm mt-1">Manage team member profiles displayed on the Team page</p>
            </div>
            <button onClick={openCreate}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#1a3361] transition-colors shadow-sm">
              <Plus className="h-4 w-4" />New Member
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12 text-slate-400">Loading...</div>
          ) : members.length === 0 ? (
            <div className="text-center py-12 text-slate-400">No team members yet. Click &quot;New Member&quot; to add one.</div>
          ) : (
            <div className="space-y-3">
              {members.map((member, idx) => (
                <div key={member.id}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${member.active ? 'border-slate-200 bg-white hover:border-slate-300' : 'border-slate-200 bg-slate-50 opacity-70'}`}>

                  {/* Reorder */}
                  <div className="flex flex-col gap-0.5 shrink-0">
                    <button onClick={() => handleReorder(member.id, 'up')} disabled={idx === 0}
                      className="p-1 rounded text-slate-300 hover:text-slate-500 disabled:opacity-20 transition-colors">
                      <ChevronUp className="h-3.5 w-3.5" />
                    </button>
                    <GripVertical className="h-3.5 w-3.5 text-slate-300 mx-auto" />
                    <button onClick={() => handleReorder(member.id, 'down')} disabled={idx === members.length - 1}
                      className="p-1 rounded text-slate-300 hover:text-slate-500 disabled:opacity-20 transition-colors">
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0 relative">
                    {member.imageUrl ? (
                      <Image src={member.imageUrl} alt={member.name} fill className="object-cover object-top" sizes="48px" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs font-bold">
                        {member.name.charAt(0)}
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-slate-900 truncate">{member.name}</h3>
                      {member.featured && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
                          <Star className="h-2.5 w-2.5" />Featured
                        </span>
                      )}
                      {member.active ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-50 text-green-700 border border-green-200 shrink-0">
                          <Eye className="h-2.5 w-2.5" />Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-500 border border-slate-200 shrink-0">
                          <EyeOff className="h-2.5 w-2.5" />Hidden
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#38BDF8] truncate">{member.role}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{member.department} • Order: {member.sortOrder}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => handleToggleActive(member)}
                      className={`p-2 rounded-lg transition-colors ${member.active ? 'hover:bg-amber-50 text-slate-500 hover:text-amber-600' : 'hover:bg-green-50 text-slate-500 hover:text-green-600'}`}
                      title={member.active ? 'Deactivate' : 'Activate'}>
                      {member.active ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    <button onClick={() => openEdit(member)}
                      className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button onClick={() => setDeleteConfirm(member.id)}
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
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Delete Team Member</h2>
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
                {editMember ? 'Edit Team Member' : 'New Team Member'}
              </h2>
              <button onClick={() => setShowModal(false)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5">

              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                <input type="text" value={formData.name} onChange={set('name')}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                  placeholder="e.g. Furkan Hossain" required />
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Role / Title</label>
                <input type="text" value={formData.role} onChange={set('role')}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                  placeholder="e.g. Chairman & CEO" required />
              </div>

              {/* Department + Profile Tag */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Department</label>
                  <input type="text" value={formData.department} onChange={set('department')}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                    placeholder="e.g. Public Health" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Profile Tag
                    <span className="ml-1 text-[11px] font-normal text-slate-400">optional capsule label</span>
                  </label>
                  <input type="text" value={formData.profileTag ?? ''} onChange={set('profileTag')}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                    placeholder="e.g. PUBLIC HEALTH RESEARCH" />
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Biography</label>
                <textarea value={formData.bio} onChange={set('bio')} rows={5}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                  placeholder="Full biography shown in the team modal..." />
              </div>

              {/* Expertise */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Core Expertise
                  <span className="ml-2 text-[11px] font-normal text-slate-400">One item per line</span>
                </label>
                <textarea value={formData.expertise} onChange={set('expertise')} rows={5}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                  placeholder={`Public Health Research\nMonitoring and Evaluation\nHIV and Key Population Studies`} />
                <p className="mt-1.5 text-[11px] text-slate-400">Each line becomes one expertise bullet in the modal.</p>
              </div>

              {/* Image */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Profile Image</label>
                <div className="flex items-center gap-3">
                  <input type="text" value={formData.imageUrl} onChange={set('imageUrl')}
                    placeholder="/uploads/filename.png or /assets/name.png"
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]" />
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors">
                    <Upload className="h-4 w-4" />
                    {uploading ? 'Uploading…' : 'Upload'}
                    <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleUpload} className="hidden" />
                  </label>
                </div>
                {formData.imageUrl && (
                  <div className="mt-3 w-16 h-16 rounded-lg overflow-hidden bg-slate-100 relative">
                    <Image src={formData.imageUrl} alt="Preview" fill className="object-cover object-top" sizes="64px" />
                  </div>
                )}
              </div>

              {/* Contact fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Email <span className="text-[11px] font-normal text-slate-400">optional</span></label>
                  <input type="email" value={formData.email ?? ''} onChange={set('email')}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                    placeholder="name@rm-consultants.asia" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">LinkedIn URL <span className="text-[11px] font-normal text-slate-400">optional</span></label>
                  <input type="url" value={formData.linkedinUrl ?? ''} onChange={set('linkedinUrl')}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                    placeholder="https://linkedin.com/in/..." />
                </div>
              </div>

              {/* Sort order + toggles */}
              <div className="border-t border-slate-100 pt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Sort Order
                    <span className="ml-2 text-[11px] font-normal text-slate-400">Lower = appears first</span>
                  </label>
                  <input type="number" value={formData.sortOrder}
                    onChange={(e) => setFormData((p) => ({ ...p, sortOrder: parseInt(e.target.value) || 0 }))}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E90FF]/30 focus:border-[#1E90FF]"
                    min={0} />
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <input type="checkbox" id="member-active" checked={formData.active}
                      onChange={(e) => setFormData((p) => ({ ...p, active: e.target.checked }))}
                      className="w-4 h-4 rounded border-slate-300 text-[#1E90FF] focus:ring-[#1E90FF]/30" />
                    <label htmlFor="member-active" className="text-sm font-medium text-slate-700 cursor-pointer">
                      Active — visible on the Team page
                    </label>
                  </div>
                  <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <input type="checkbox" id="member-featured" checked={formData.featured}
                      onChange={(e) => setFormData((p) => ({ ...p, featured: e.target.checked }))}
                      className="w-4 h-4 rounded border-slate-300 text-[#1E90FF] focus:ring-[#1E90FF]/30" />
                    <label htmlFor="member-featured" className="text-sm font-medium text-slate-700 cursor-pointer">
                      Featured — highlight this member
                    </label>
                  </div>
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
