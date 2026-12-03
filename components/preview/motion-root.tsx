'use client'

import type { ReactNode } from 'react'
import { MotionConfig } from 'motion/react'

/** Honour the visitor's reduced-motion setting for every motion component in the previews. */
export default function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
