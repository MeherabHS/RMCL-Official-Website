import type { ReactNode } from 'react'
import { R3Shell } from '@/components/preview3/shell'

/** Admin live-preview frames render inside the new (round 3) site's header and footer. */
export default function AdminPreviewLayout({ children }: { children: ReactNode }) {
  return <R3Shell>{children}</R3Shell>
}
