'use client'

/**
 * Team admin: list (search, department filter, show/hide, reorder, delete) and a member editor
 * whose live preview renders the real public Team card and profile window from app/team.
 */
import { Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowDown, ArrowLeft, ArrowUp, Eye, EyeOff, Pencil, Plus, Search, Star, Trash2, User } from 'lucide-react'
import {
  api, Button, Card, ConfirmDialog, EmptyState, Field, FileInput, inputClass, Notice, PageHeader, Toggle, useUnsavedGuard, type NoticeState,
} from '@/components/admin/ui'
import { PreviewPane } from '@/components/admin/preview-pane'
import type { TeamMember as PublicMember } from '@/lib/team-data'
import type { TeamMemberData as Member } from '@/lib/cms-data'

type Form = Omit<Member, 'id' | 'profileTag' | 'linkedinUrl' | 'email' | 'phone'> & {
  profileTag: string
  linkedinUrl: string
  email: string
  phone: string
}

const toForm = (m: Member | null, nextOrder: number): Form => ({
  name: m?.name ?? '',
  role: m?.role ?? '',
  department: m?.department ?? '',
  profileTag: m?.profileTag ?? '',
  imageUrl: m?.imageUrl ?? '',
  bio: m?.bio ?? '',
  expertise: m?.expertise ?? '',
  linkedinUrl: m?.linkedinUrl ?? '',
  email: m?.email ?? '',
  phone: m?.phone ?? '',
  sortOrder: m?.sortOrder ?? nextOrder,
  featured: m?.featured ?? false,
  active: m?.active ?? true,
})

const expertiseItems = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean)

/** The shape the public Team page components render. */
const toPublic = (f: Form): PublicMember => ({
  id: 'preview',
  name: f.name.trim() || 'Full name',
  role: f.role.trim() || 'Role or job title',
  department: f.department.trim(),
  profileTag: f.profileTag.trim() || undefined,
  imageUrl: f.imageUrl,
  bio: f.bio.trim() || 'The biography will appear here.',
  expertise: expertiseItems(f.expertise),
})

const errText = (e: unknown, fallback: string) => (e instanceof Error ? e.message : fallback)
const iconBtn =
  'rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30 disabled:hover:bg-transparent ' +
  'focus-visible:outline-2 focus-visible:outline-[#3A8DCC]'

export default function AdminTeamPage() {
  return <Suspense><TeamPage /></Suspense>
}

function TeamPage() {
  const router = useRouter()
  const params = useSearchParams()
  const [members, setMembers] = useState<Member[] | null>(null)
  const [query, setQuery] = useState('')
  const [dept, setDept] = useState('')
  const [editing, setEditing] = useState<Member | 'new' | null>(null)
  const [toDelete, setToDelete] = useState<Member | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [notice, setNotice] = useState<NoticeState>(null)
  const closeNotice = useCallback(() => setNotice(null), [])
  const fail = useCallback((text: string) => setNotice({ kind: 'error', text }), [])

  const [sync, setSync] = useState<{ usingDatabase: boolean; builtInCount: number; missing: string[] } | null>(null)
  const [importing, setImporting] = useState(false)

  const load = useCallback(() => {
    api<Member[]>('/api/admin/team')
      .then(setMembers)
      .catch((e) => { setMembers((m) => m ?? []); fail(errText(e, 'Could not load the team.')) })
    api<{ usingDatabase: boolean; builtInCount: number; missing: string[] }>('/api/admin/team/import').then(setSync).catch(() => setSync(null))
  }, [fail])

  async function importTeam() {
    setImporting(true)
    try {
      const r = await api<{ added: number; skipped: number }>('/api/admin/team/import', { method: 'POST' })
      setNotice({ kind: 'success', text: `Imported ${r.added} ${r.added === 1 ? 'person' : 'people'}. The Team page now shows what you manage here.` })
      load()
    } catch (e) {
      fail(errText(e, 'Could not import the team.'))
    } finally {
      setImporting(false)
    }
  }
  useEffect(load, [load])

  const departments = useMemo(() => [...new Set((members ?? []).map((m) => m.department))].sort(), [members])
  const filtering = Boolean(query.trim() || dept)
  const shown = useMemo(
    () =>
      (members ?? [])
        .filter((m) => !dept || m.department === dept)
        .filter((m) => `${m.name} ${m.role} ${m.department}`.toLowerCase().includes(query.trim().toLowerCase())),
    [members, dept, query],
  )

  function openEditor(target: Member | 'new') {
    setEditing(target)
    window.scrollTo(0, 0)
  }

  // Deep links from the command palette and Overview: ?new=1 or ?edit=<id>
  useEffect(() => {
    if (!members) return
    const editId = params.get('edit')
    const target = params.get('new') ? 'new' : members.find((m) => m.id === editId)
    if (!target) return
    openEditor(target)
    router.replace('/admin/dashboard/team', { scroll: false })
  }, [members, params, router])

  async function toggleActive(m: Member) {
    setBusyId(m.id)
    try {
      await api(`/api/admin/team/${m.id}`, { method: 'PUT', json: { active: !m.active } })
      setNotice({ kind: 'success', text: m.active ? `${m.name} is now hidden from the Team page.` : `${m.name} is now shown on the Team page.` })
      load()
    } catch (e) {
      fail(errText(e, 'Could not update.'))
    } finally {
      setBusyId(null)
    }
  }

  /** Swaps a member with its neighbour, then renumbers everyone 1..n so ties can't block a move. */
  async function move(index: number, dir: -1 | 1) {
    if (!members) return
    const list = [...members]
    const j = index + dir
    ;[list[index], list[j]] = [list[j], list[index]]
    const changes = list.map((m, i) => ({ m, order: i + 1 })).filter(({ m, order }) => m.sortOrder !== order)
    setMembers(list.map((m, i) => ({ ...m, sortOrder: i + 1 })))
    setBusyId(list[j].id)
    try {
      await Promise.all(changes.map(({ m, order }) => api(`/api/admin/team/${m.id}`, { method: 'PUT', json: { sortOrder: order } })))
    } catch (e) {
      fail(errText(e, 'Could not save the new order.'))
    } finally {
      setBusyId(null)
      load()
    }
  }

  async function confirmDelete() {
    if (!toDelete) return
    setBusyId(toDelete.id)
    try {
      await api(`/api/admin/team/${toDelete.id}`, { method: 'DELETE' })
      setNotice({ kind: 'success', text: `${toDelete.name} was removed.` })
      setToDelete(null)
      load()
    } catch (e) {
      fail(errText(e, 'Could not delete.'))
    } finally {
      setBusyId(null)
    }
  }

  if (editing) {
    return (
      <>
        <MemberEditor
          member={editing === 'new' ? null : editing}
          nextOrder={Math.max(0, ...(members ?? []).map((m) => m.sortOrder)) + 1}
          departments={departments}
          onError={fail}
          onDone={(text) => {
            setEditing(null)
            window.scrollTo(0, 0)
            if (text) {
              setNotice({ kind: 'success', text })
              load()
            }
          }}
        />
        <Notice notice={notice} onClose={closeNotice} />
      </>
    )
  }

  const hiddenCount = members?.filter((m) => !m.active).length ?? 0
  const addButton = (
    <Button variant="primary" onClick={() => openEditor('new')}>
      <Plus className="h-4 w-4" /> Add member
    </Button>
  )

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Team"
        description={`People shown on the Team page, in this order.${members?.length ? ` ${members.length} ${members.length === 1 ? 'member' : 'members'}${hiddenCount ? `, ${hiddenCount} hidden` : ''}.` : ''}`}
        actions={addButton}
      />

      {sync && (!sync.usingDatabase || sync.missing.length > 0) && (
        <Card className="mb-6 flex flex-wrap items-center gap-4 border-amber-200 bg-amber-50/60 p-5">
          <div className="min-w-0 flex-1">
            <p className="text-[14.5px] font-semibold text-slate-900">
              {sync.usingDatabase
                ? `${sync.missing.length} ${sync.missing.length === 1 ? 'person' : 'people'} from the original team list ${sync.missing.length === 1 ? 'is' : 'are'} not here`
                : `The website still shows its built-in list of ${sync.builtInCount} people, not this list`}
            </p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-slate-600">
              {sync.usingDatabase
                ? `Missing: ${sync.missing.slice(0, 6).join(', ')}${sync.missing.length > 6 ? ` and ${sync.missing.length - 6} more` : ''}. Import adds them; nobody already here is changed.`
                : `Import copies ${sync.missing.length ? `the ${sync.missing.length} missing ${sync.missing.length === 1 ? 'person' : 'people'}` : 'everyone'} in, keeps everyone already here as they are, and switches the Team page to this list. After that, every change here shows on the website.`}
            </p>
          </div>
          <Button variant="primary" onClick={importTeam} loading={importing}>
            {sync.missing.length ? `Import ${sync.missing.length} ${sync.missing.length === 1 ? 'person' : 'people'}` : 'Use this list on the website'}
          </Button>
        </Card>
      )}

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[14rem] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input aria-label="Search team members" className={`${inputClass} pl-9`} placeholder="Search by name, role or department" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <select aria-label="Filter by department" className={`${inputClass} w-auto min-w-[12rem]`} value={dept} onChange={(e) => setDept(e.target.value)}>
          <option value="">All departments</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {members === null ? (
        <Card className="px-6 py-16 text-center text-[14px] text-slate-500">Loading…</Card>
      ) : members.length === 0 ? (
        <EmptyState title="No team members yet" body="Add the first person. You can keep them hidden until their profile is ready." action={addButton} />
      ) : shown.length === 0 ? (
        <Card className="px-6 py-12 text-center text-[14px] text-slate-500">No team members match.</Card>
      ) : (
        <>
          <Card className="overflow-hidden">
            <ul className="divide-y divide-slate-100">
              {shown.map((m, i) => (
                <li key={m.id} className={`flex items-center gap-3 px-3 py-3 sm:gap-4 sm:px-5 ${m.active ? '' : 'bg-slate-50/70'}`}>
                  <span className="w-6 shrink-0 text-center text-[12.5px] tabular-nums text-slate-400" title="Position on the Team page">{m.sortOrder}</span>
                  {m.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.imageUrl} alt="" className={`h-12 w-12 shrink-0 rounded-xl border border-slate-200 bg-white object-cover object-top ${m.active ? '' : 'opacity-50'}`} />
                  ) : (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400"><User className="h-5 w-5" /></span>
                  )}
                  <div className="min-w-0 flex-1">
                    <button type="button" onClick={() => openEditor(m)} className="block max-w-full truncate text-left text-[14.5px] font-medium text-slate-900 hover:text-[#3A8DCC]">
                      {m.name}
                    </button>
                    <p className="truncate text-[13px] text-slate-500">{m.role}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-slate-500">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5">{m.department}</span>
                      {!m.active && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2 py-0.5 font-medium text-amber-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> Hidden
                        </span>
                      )}
                      {m.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5 font-medium text-sky-700">
                          <Star className="h-3 w-3" /> Featured
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center justify-end gap-0.5">
                    <button type="button" className={iconBtn} onClick={() => move(i, -1)} disabled={filtering || i === 0 || busyId !== null} aria-label={`Move ${m.name} up`}>
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button type="button" className={iconBtn} onClick={() => move(i, 1)} disabled={filtering || i === shown.length - 1 || busyId !== null} aria-label={`Move ${m.name} down`}>
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <Button size="sm" variant="ghost" onClick={() => toggleActive(m)} loading={busyId === m.id && !toDelete} aria-label={m.active ? `Hide ${m.name} from the website` : `Show ${m.name} on the website`}>
                      {busyId === m.id && !toDelete ? null : m.active ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      <span className="hidden sm:inline">{m.active ? 'Hide' : 'Show'}</span>
                    </Button>
                    <button type="button" className={iconBtn} onClick={() => openEditor(m)} aria-label={`Edit ${m.name}`}>
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button type="button" className={`${iconBtn} hover:!bg-red-50 hover:!text-red-600`} onClick={() => setToDelete(m)} aria-label={`Delete ${m.name}`}>
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
          {filtering && <p className="mt-3 text-[12.5px] text-slate-500">Clear the search and department filter to change the order.</p>}
        </>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete this team member?"
        body={<>{toDelete?.name} will be removed from the website permanently. To take them off the Team page for now, hide them instead.</>}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
        busy={Boolean(toDelete) && busyId === toDelete?.id}
      />
      <Notice notice={notice} onClose={closeNotice} />
    </div>
  )
}

// ── Editor ────────────────────────────────────────────────────────────────────

function MemberEditor({
  member, nextOrder, departments, onError, onDone,
}: {
  member: Member | null
  nextOrder: number
  departments: string[]
  onError: (msg: string) => void
  /** Called with a success message after saving, or with nothing when leaving without saving. */
  onDone: (successText?: string) => void
}) {
  const [initial] = useState(() => toForm(member, nextOrder))
  const [form, setForm] = useState(initial)
  const [view, setView] = useState<'edit' | 'preview'>('edit')
  const [saving, setSaving] = useState(false)
  const [confirmLeave, setConfirmLeave] = useState(false)
  const dirty = JSON.stringify(form) !== JSON.stringify(initial)
  useUnsavedGuard(dirty)

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }))
  const text = (key: Exclude<keyof Form, 'sortOrder' | 'featured' | 'active'>) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(key, e.target.value),
  })
  const items = expertiseItems(form.expertise)
  const preview = useMemo(() => toPublic(form), [form])

  async function save() {
    const missing = [!form.name.trim() && 'a name', !form.role.trim() && 'a role', !form.department.trim() && 'a department'].filter(Boolean)
    if (missing.length) return onError(`Add ${missing.join(', ')} before saving.`)
    if (form.linkedinUrl.trim() && !/^https?:\/\//i.test(form.linkedinUrl.trim())) return onError('The LinkedIn address must start with https://')
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return onError('That email address doesn’t look right.')

    const body = {
      ...Object.fromEntries(Object.entries(form).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v])),
      expertise: items.join('\n'),
    }
    setSaving(true)
    try {
      if (member) await api(`/api/admin/team/${member.id}`, { method: 'PUT', json: body })
      else await api('/api/admin/team', { method: 'POST', json: body })
      const name = form.name.trim()
      onDone(member ? `Changes to ${name} saved.` : `${name} was added${form.active ? ' to the Team page' : ' (hidden)'}.`)
    } catch (e) {
      onError(errText(e, 'Could not save.'))
      setSaving(false)
    }
  }

  return (
    <div className="-mx-4 -my-8 sm:-mx-8 lg:-mx-10">
      {/* Top bar */}
      <div className="sticky top-14 z-20 flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-8 lg:top-0 lg:px-10">
        <button type="button" onClick={() => (dirty ? setConfirmLeave(true) : onDone())} className="inline-flex items-center gap-1.5 text-[13px] text-slate-500 hover:text-slate-800">
          <ArrowLeft className="h-4 w-4" /> Team
        </button>
        <span className="text-slate-300">/</span>
        <span className="min-w-0 max-w-[40ch] truncate text-[14px] font-medium text-slate-800">{form.name || 'New team member'}</span>
        <span className={`text-[12.5px] ${dirty ? 'text-amber-600' : 'text-slate-400'}`}>{dirty ? 'Unsaved changes' : ''}</span>
        <div className="ml-auto flex items-center gap-2">
          <Button onClick={() => (dirty ? setConfirmLeave(true) : onDone())} disabled={saving}>Cancel</Button>
          <Button variant="primary" onClick={save} loading={saving}>{member ? 'Save changes' : 'Add member'}</Button>
        </div>
      </div>

      {/* Below xl: switch between editing and previewing */}
      <div className="flex gap-1 border-b border-slate-200 bg-white px-4 py-2 xl:hidden" role="group" aria-label="View">
        {(['edit', 'preview'] as const).map((v) => (
          <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v}
            className={`flex-1 rounded-lg py-1.5 text-[13px] font-medium ${view === v ? 'bg-slate-900 text-white' : 'text-slate-600'}`}>
            {v === 'edit' ? 'Edit' : 'Preview'}
          </button>
        ))}
      </div>

      <div className="grid xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className={`space-y-6 px-4 py-8 sm:px-8 lg:px-10 ${view === 'preview' ? 'hidden xl:block' : ''}`}>
          <Card className="space-y-5 p-6">
            <h2 className="text-[15px] font-semibold text-slate-900">Profile</h2>
            <Field label="Full name" count={form.name.length} max={40} hint="Shown on the card and at the top of the profile window.">
              {(id) => <input id={id} className={inputClass} maxLength={200} {...text('name')} placeholder="e.g. Dr. May H. Maloba" />}
            </Field>
            <Field label="Role" count={form.role.length} max={60} hint="The job title under the name, in light blue.">
              {(id) => <input id={id} className={inputClass} maxLength={200} {...text('role')} placeholder="e.g. Country Director, RMCL Kenya" />}
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Department" hint="Pick an existing one or type a new one.">
                {(id) => (
                  <>
                    <input id={id} list="team-departments" className={inputClass} maxLength={200} {...text('department')} placeholder="e.g. Public Health" />
                    <datalist id="team-departments">{departments.map((d) => <option key={d} value={d} />)}</datalist>
                  </>
                )}
              </Field>
              <Field label="Profile tag (optional)" hint="The small label in the profile window. Leave empty to show the department.">
                {(id) => <input id={id} className={inputClass} maxLength={200} {...text('profileTag')} placeholder={form.department || 'e.g. Public Health'} />}
              </Field>
            </div>
            <Field label="Photo" hint="A portrait, ideally square or taller than wide; the card shows it top-aligned on white. JPG, PNG or WebP, up to 5 MB.">
              {() => <FileInput value={form.imageUrl} onChange={(v) => set('imageUrl', v)} label="Upload photo" onError={onError} />}
            </Field>
            <Field label="Biography" count={form.bio.length} max={800} hint="Shown in the profile window. Most profiles are 400 to 700 characters; longer text scrolls.">
              {(id) => <textarea id={id} rows={8} className={inputClass} maxLength={10000} {...text('bio')} placeholder="Background, years of experience, areas of work and notable projects." />}
            </Field>
            <Field label="Core expertise" hint={`One per line. Shown as a checklist under “Core Expertise”.${items.length ? ` ${items.length} ${items.length === 1 ? 'item' : 'items'}.` : ''}`}>
              {(id) => <textarea id={id} rows={6} className={inputClass} maxLength={5000} {...text('expertise')} placeholder={'Public Health Research\nMonitoring and Evaluation\nData Quality Assurance'} />}
            </Field>
          </Card>

          <Card className="space-y-5 p-6">
            <div>
              <h2 className="text-[15px] font-semibold text-slate-900">Contact details</h2>
              <p className="mt-1 text-[13px] text-slate-500">Optional. Stored for your records; the current Team page doesn’t display them.</p>
            </div>
            <Field label="LinkedIn address">
              {(id) => <input id={id} type="url" className={inputClass} maxLength={500} {...text('linkedinUrl')} placeholder="https://www.linkedin.com/in/…" />}
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Email">
                {(id) => <input id={id} type="email" className={inputClass} maxLength={254} {...text('email')} placeholder="name@rm-consultants.asia" />}
              </Field>
              <Field label="Phone">
                {(id) => <input id={id} type="tel" className={inputClass} maxLength={50} {...text('phone')} placeholder="+880 …" />}
              </Field>
            </div>
          </Card>

          <Card className="space-y-5 p-6">
            <h2 className="text-[15px] font-semibold text-slate-900">Visibility &amp; order</h2>
            <div className="space-y-1">
              <Toggle checked={form.active} onChange={(v) => set('active', v)} label="Show on the Team page" />
              <p className="pl-14 text-[12.5px] text-slate-500">Hidden members stay here but don’t appear on the website.</p>
            </div>
            <div className="space-y-1">
              <Toggle checked={form.featured} onChange={(v) => set('featured', v)} label="Featured" />
              <p className="pl-14 text-[12.5px] text-slate-500">Marks a key person. The current Team page design doesn’t use this yet.</p>
            </div>
            <Field label="Position" hint="Lower numbers appear first. You can also use the arrows in the team list.">
              {(id) => (
                <input id={id} type="number" min={0} max={9999} className={`${inputClass} max-w-[8rem]`} value={form.sortOrder}
                  onChange={(e) => set('sortOrder', Math.max(0, Math.min(9999, Math.trunc(Number(e.target.value)) || 0)))} />
              )}
            </Field>
          </Card>
        </div>

        <div className={`border-l border-slate-200 bg-slate-100 ${view === 'edit' ? 'hidden xl:block' : ''}`}>
          {!form.active && (
            <p className="mx-4 mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-[13px] text-amber-800">
              Hidden: this person won’t appear on the website until “Show on the Team page” is on.
            </p>
          )}
          <PreviewPane src="/admin/preview/team" draft={preview} />
        </div>
      </div>

      <ConfirmDialog
        open={confirmLeave}
        title="Discard your changes?"
        body="You have edits that haven’t been saved. Leaving now loses them."
        confirmLabel="Discard"
        onConfirm={() => onDone()}
        onCancel={() => setConfirmLeave(false)}
      />
    </div>
  )
}
