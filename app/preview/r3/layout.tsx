import type { ReactNode } from 'react'
import { R3Shell } from '@/components/preview3/shell'

/** Round 3 site shell: fonts, header and footer for every /preview/r3 page. */
export default function R3Layout({ children }: { children: ReactNode }) {
  return <R3Shell>{children}</R3Shell>
}
