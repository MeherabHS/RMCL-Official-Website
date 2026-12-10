'use client'

/**
 * Live preview for admin editors. Iframes a page under /admin/preview/* that renders the real
 * public component, scaled to fit, and streams the current draft into it with postMessage.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { Monitor, Smartphone } from 'lucide-react'

const READY = 'admin-preview-ready'
const DRAFT = 'admin-preview-draft'

export function PreviewPane<T>({ src, draft }: { src: string; draft: T }) {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop')
  const frameRef = useRef<HTMLIFrameElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ w: 800, h: 800 })
  const draftRef = useRef(draft)
  draftRef.current = draft
  const send = useCallback(
    () => frameRef.current?.contentWindow?.postMessage({ type: DRAFT, draft: draftRef.current }, window.location.origin),
    [],
  )

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setBox({ w: entry.contentRect.width, h: entry.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    // The frame announces itself on every (re)load; answer with the current draft.
    const onMessage = (e: MessageEvent) => {
      if (e.origin === window.location.origin && e.data?.type === READY && e.source === frameRef.current?.contentWindow) send()
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [send])

  useEffect(send, [draft, send])

  const width = device === 'desktop' ? 1280 : 390
  const scale = Math.min(1, Math.max(0.1, (box.w - 32) / width))
  const height = Math.max(200, box.h - 16)

  return (
    <div className="sticky top-[7.5rem] flex h-[calc(100vh-7.5rem)] flex-col lg:top-[4.25rem] lg:h-[calc(100vh-4.25rem)]">
      <div className="flex items-center justify-between px-4 py-2.5">
        <p className="text-[12.5px] text-slate-500">Live preview: exactly how the page will look</p>
        <div className="flex rounded-lg border border-slate-200 bg-white p-0.5" role="group" aria-label="Preview size">
          {([['desktop', Monitor], ['mobile', Smartphone]] as const).map(([d, Icon]) => (
            <button
              key={d}
              type="button"
              onClick={() => setDevice(d)}
              aria-pressed={device === d}
              aria-label={`${d} preview`}
              className={`rounded-md p-1.5 ${device === d ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>
      <div ref={boxRef} className="relative flex-1 overflow-hidden px-4 pb-4">
        <div className="mx-auto overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200" style={{ width: width * scale, height }}>
          <iframe
            ref={frameRef}
            src={src}
            title="Live preview"
            style={{ width, height: height / scale, transform: `scale(${scale})`, transformOrigin: 'top left', border: 0 }}
          />
        </div>
      </div>
    </div>
  )
}

/** For the framed preview page: returns the latest draft the editor sent (null until the first one). */
export function usePreviewDraft<T>(): T | null {
  const [draft, setDraft] = useState<T | null>(null)
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === window.location.origin && e.data?.type === DRAFT) setDraft(e.data.draft as T)
    }
    window.addEventListener('message', onMessage)
    window.parent.postMessage({ type: READY }, window.location.origin)
    return () => window.removeEventListener('message', onMessage)
  }, [])
  return draft
}
