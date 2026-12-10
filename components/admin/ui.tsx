'use client'

/**
 * Shared admin panel building blocks: page header, buttons, fields, notices,
 * confirm dialog, API + upload helpers and an unsaved-changes guard.
 */
import { useEffect, useId, useState, type ReactNode } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Upload, X } from 'lucide-react'

// ── API ───────────────────────────────────────────────────────────────────────

/** JSON fetch that throws the server's error message; a 401 sends the editor back to login. */
export async function api<T = unknown>(url: string, init?: RequestInit & { json?: unknown }): Promise<T> {
  const { json, ...rest } = init ?? {}
  const res = await fetch(url, {
    cache: 'no-store',
    credentials: 'include',
    ...rest,
    ...(json !== undefined && {
      body: JSON.stringify(json),
      headers: { 'Content-Type': 'application/json', ...rest.headers },
    }),
  })
  if (res.status === 401) {
    window.location.href = '/admin/login'
    throw new Error('Your session has expired. Please sign in again.')
  }
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new Error((data as { error?: string } | null)?.error || `Request failed (${res.status}).`)
  return data as T
}

/** Uploads an image or PDF and returns its public path, e.g. /uploads/123-ab.webp */
export async function uploadFile(file: File): Promise<string> {
  const fd = new FormData()
  fd.append('file', file)
  const data = await api<{ path: string }>('/api/admin/upload', { method: 'POST', body: fd })
  return data.path
}

/** Warns before closing the tab or navigating away with unsaved edits. */
export function useUnsavedGuard(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [dirty])
}

// ── Layout ────────────────────────────────────────────────────────────────────

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
      <div>
        <h1 className="text-[26px] font-semibold tracking-tight text-slate-900">{title}</h1>
        {description && <p className="mt-1 text-[14px] text-slate-500">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-slate-200/80 bg-white ${className}`}>{children}</div>
}

// ── Buttons ───────────────────────────────────────────────────────────────────

const BTN = {
  primary: 'bg-[#0B1F3A] text-white hover:bg-[#16325A] disabled:bg-slate-300',
  accent: 'bg-[#3A8DCC] text-white hover:bg-[#2F7AB4] disabled:bg-slate-300',
  secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 disabled:text-slate-300',
  ghost: 'text-slate-600 hover:bg-slate-100 disabled:text-slate-300',
  danger: 'bg-red-600 text-white hover:bg-red-700 disabled:bg-red-300',
}

export function Button({
  variant = 'secondary',
  size = 'md',
  loading,
  className = '',
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof BTN
  size?: 'sm' | 'md'
  loading?: boolean
}) {
  return (
    <button
      type="button"
      {...props}
      disabled={props.disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A8DCC] disabled:cursor-not-allowed
        ${size === 'sm' ? 'h-8 px-3 text-[13px]' : 'h-10 px-4 text-[14px]'} ${BTN[variant]} ${className}`}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  )
}

// ── Fields ────────────────────────────────────────────────────────────────────

export const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 placeholder:text-slate-400 ' +
  'focus:outline-none focus:border-[#3A8DCC] focus:ring-4 focus:ring-[#3A8DCC]/10 transition'

/** Label + control + hint, with an optional character counter that turns amber past `max`. */
export function Field({
  label,
  hint,
  count,
  max,
  children,
}: {
  label: string
  hint?: ReactNode
  count?: number
  max?: number
  children: (id: string) => ReactNode
}) {
  const id = useId()
  const over = max !== undefined && count !== undefined && count > max
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 mb-1.5">
        <label htmlFor={id} className="text-[13px] font-medium text-slate-700">{label}</label>
        {count !== undefined && (
          <span className={`text-[12px] tabular-nums ${over ? 'text-amber-600 font-medium' : 'text-slate-400'}`}>
            {count}{max !== undefined && ` / ${max}`}
          </span>
        )}
      </div>
      {children(id)}
      {hint && <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500">{hint}</p>}
    </div>
  )
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-3 text-[14px] text-slate-700"
    >
      <span className={`relative h-6 w-11 rounded-full transition-colors ${checked ? 'bg-emerald-500' : 'bg-slate-300'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
      </span>
      {label}
    </button>
  )
}

/** Upload button + current file; `accept` decides images vs PDFs. */
export function FileInput({
  value,
  onChange,
  accept = 'image/jpeg,image/png,image/webp',
  label = 'Upload image',
  onError,
}: {
  value: string
  onChange: (path: string) => void
  accept?: string
  label?: string
  onError: (msg: string) => void
}) {
  const [busy, setBusy] = useState(false)
  const isImage = accept.startsWith('image')
  return (
    <div className="flex items-center gap-3">
      {isImage && value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="h-14 w-20 shrink-0 rounded-lg border border-slate-200 object-cover bg-slate-50" />
      )}
      <label className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 text-[13px] font-medium text-slate-600 hover:border-[#3A8DCC] hover:text-[#3A8DCC] ${busy ? 'pointer-events-none opacity-60' : ''}`}>
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
        {busy ? 'Uploading…' : value ? 'Replace' : label}
        <input
          type="file"
          accept={accept}
          className="sr-only"
          onChange={async (e) => {
            const file = e.target.files?.[0]
            e.target.value = ''
            if (!file) return
            setBusy(true)
            try {
              onChange(await uploadFile(file))
            } catch (err) {
              onError(err instanceof Error ? err.message : 'Upload failed.')
            } finally {
              setBusy(false)
            }
          }}
        />
      </label>
      {value && (
        <>
          {!isImage && <span className="min-w-0 truncate text-[13px] text-slate-500">{value.split('/').pop()}</span>}
          <button type="button" onClick={() => onChange('')} className="text-[13px] text-slate-400 hover:text-red-600">
            Remove
          </button>
        </>
      )}
    </div>
  )
}

// ── Feedback ──────────────────────────────────────────────────────────────────

export type NoticeState = { kind: 'error' | 'success'; text: string } | null

export function Notice({ notice, onClose }: { notice: NoticeState; onClose: () => void }) {
  useEffect(() => {
    if (notice?.kind !== 'success') return
    const t = setTimeout(onClose, 3500)
    return () => clearTimeout(t)
  }, [notice, onClose])
  if (!notice) return null
  const error = notice.kind === 'error'
  return (
    <div
      role={error ? 'alert' : 'status'}
      className={`fixed bottom-6 right-6 z-50 flex max-w-sm items-start gap-3 rounded-xl border px-4 py-3 shadow-lg ${
        error ? 'border-red-200 bg-red-50 text-red-800' : 'border-emerald-200 bg-emerald-50 text-emerald-800'
      }`}
    >
      {error ? <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> : <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
      <p className="text-[13.5px] leading-snug">{notice.text}</p>
      <button type="button" onClick={onClose} aria-label="Dismiss" className="ml-1 opacity-60 hover:opacity-100">
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel = 'Delete',
  onConfirm,
  onCancel,
  busy,
}: {
  open: boolean
  title: string
  body: ReactNode
  confirmLabel?: string
  onConfirm: () => void
  onCancel: () => void
  busy?: boolean
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onCancel])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" onClick={onCancel}>
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="confirm-title" className="text-[17px] font-semibold text-slate-900">{title}</h2>
        <div className="mt-2 text-[14px] leading-relaxed text-slate-600">{body}</div>
        <div className="mt-6 flex justify-end gap-2">
          <Button onClick={onCancel} autoFocus>Cancel</Button>
          <Button variant="danger" onClick={onConfirm} loading={busy}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  )
}

export function StatusBadge({ published }: { published: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-medium ${
        published ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${published ? 'bg-emerald-500' : 'bg-amber-500'}`} />
      {published ? 'Published' : 'Draft'}
    </span>
  )
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <Card className="px-6 py-16 text-center">
      <p className="text-[16px] font-semibold text-slate-800">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-[14px] text-slate-500">{body}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </Card>
  )
}
