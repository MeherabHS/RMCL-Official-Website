'use client'

import { use, useEffect, useState } from 'react'
import Link from 'next/link'
import { api } from '@/components/admin/ui'
import { AboutEditor, type AboutItem } from '@/components/admin/about-editor'

export default function EditAboutPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [all, setAll] = useState<AboutItem[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api<AboutItem[]>('/api/admin/about')
      .then(setAll)
      .catch((e) => setError(e instanceof Error ? e.message : 'Could not load this tile.'))
  }, [id])

  const item = all?.find((i) => i.id === id)
  if (error || (all && !item)) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <p className="text-[16px] font-semibold text-slate-800">{error || 'This tile no longer exists.'}</p>
        <Link href="/admin/dashboard/about" className="mt-4 inline-block text-[14px] text-[#3A8DCC] hover:underline">Back to About tiles</Link>
      </div>
    )
  }
  if (!all || !item) return <p className="py-16 text-center text-[14px] text-slate-500">Loading…</p>
  return <AboutEditor key={item.id} item={item} others={all} />
}
