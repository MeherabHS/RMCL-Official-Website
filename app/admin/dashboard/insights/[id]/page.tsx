'use client'

import { use, useEffect, useState } from 'react'
import Link from 'next/link'
import { api } from '@/components/admin/ui'
import { InsightEditor, type InsightPost } from '@/components/admin/insight-editor'

export default function EditInsightPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [post, setPost] = useState<InsightPost | null | undefined>(undefined)
  const [error, setError] = useState('')

  useEffect(() => {
    // shortcut: the admin list endpoint returns every post; add GET /api/admin/insights/[id] if posts grow into the hundreds
    api<InsightPost[]>('/api/admin/insights')
      .then((all) => setPost(all.find((p) => p.id === id) ?? null))
      .catch((e) => setError(e instanceof Error ? e.message : 'Could not load this insight.'))
  }, [id])

  if (error || post === null) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <p className="text-[16px] font-semibold text-slate-800">{error || 'This insight no longer exists.'}</p>
        <Link href="/admin/dashboard/insights" className="mt-4 inline-block text-[14px] text-[#3A8DCC] hover:underline">Back to Insights</Link>
      </div>
    )
  }
  if (post === undefined) return <p className="py-16 text-center text-[14px] text-slate-500">Loading…</p>
  return <InsightEditor key={post.id} post={post} />
}
