'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

const SHOW_AFTER_PX = 320

export default function GoToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = (): void => setVisible(window.scrollY > SHOW_AFTER_PX)
    queueMicrotask(onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      title="Go to top"
      aria-label="Go to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center
                 rounded-full border border-white/50 bg-white/80 text-[#112755] shadow-lg
                 backdrop-blur-md transition-colors hover:bg-white/90 focus:outline-none
                 focus-visible:ring-2 focus-visible:ring-[#38BDF8]/50"
    >
      <ArrowUp className="h-4 w-4 shrink-0" strokeWidth={2.25} aria-hidden />
    </button>
  )
}
