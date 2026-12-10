'use client'

/** Live preview frame for the About tile editor: the new (round 3) site's tile page with the draft. */
import { R3AboutItem } from '@/components/preview3/pages/about/about-item'
import { usePreviewDraft } from '@/components/admin/preview-pane'

type Tile = { id: string; title: string; description: string; image: string; slug: string }

export default function AboutPreviewFrame() {
  const draft = usePreviewDraft<{ item: Tile; relatedItems: Tile[] }>()
  if (!draft) return <p className="p-10 text-center text-sm text-slate-400">Loading preview…</p>
  return <R3AboutItem item={draft.item} related={draft.relatedItems} />
}
