'use client'

import { useEffect, useState } from 'react'
import { api } from '@/components/admin/ui'
import { AboutEditor, type AboutItem } from '@/components/admin/about-editor'

export default function NewAboutPage() {
  const [others, setOthers] = useState<AboutItem[]>([])
  useEffect(() => { api<AboutItem[]>('/api/admin/about').then(setOthers).catch(() => {}) }, []) // only feeds the preview's "Other Sectors"
  return <AboutEditor item={null} others={others} />
}
