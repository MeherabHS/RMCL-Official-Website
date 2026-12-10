'use client'

/**
 * Live preview frame for the insight editor: the new (round 3) site's insight page with the
 * editor's draft, so the preview matches the site exactly. Under /admin, so proxy.ts guards it.
 */
import { R3InsightArticle } from '@/components/preview3/pages/insights/article'
import { STUDY_FACTS } from '@/components/preview3/pages/insights/study-facts'
import { formatDate, relatedServices } from '@/components/preview3/pages/insights/content'
import { P, isPlaceholderImage } from '@/components/preview3/photos'
import { usePreviewDraft } from '@/components/admin/preview-pane'

type InsightDraft = { title: string; summary: string; content: string; image: string; slug: string }

export default function InsightPreviewFrame() {
  const draft = usePreviewDraft<InsightDraft>()
  if (!draft) return <p className="p-10 text-center text-sm text-slate-400">Loading preview…</p>

  const title = draft.title || 'Untitled insight'
  const summary = draft.summary || 'Your summary will appear here.'
  return (
    <R3InsightArticle
      slug={draft.slug}
      title={title}
      summary={summary}
      label={`Research Insight · ${formatDate(new Date())}`}
      // Same as the public page: the uploaded image is the report cover, shown whole in the hero
      photo={P.officeWall}
      cover={isPlaceholderImage(draft.image) ? null : draft.image}
      facts={STUDY_FACTS[draft.slug]}
      content={draft.content}
      services={relatedServices(`${title} ${summary} ${draft.slug}`)}
      more={[]}
    />
  )
}
