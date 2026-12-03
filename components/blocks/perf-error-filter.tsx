'use client'

import { useEffect } from 'react'

/** Suppress noisy DataCloneError from PerformanceServerTiming in dev tools / extensions. */
export default function PerfErrorFilter() {
  useEffect(() => {
    const onError = (e: ErrorEvent) => {
      if (
        e.error instanceof DOMException &&
        e.error.name === 'DataCloneError' &&
        e.message?.includes('PerformanceServerTiming')
      ) {
        e.stopImmediatePropagation()
        e.preventDefault()
      }
    }
    window.addEventListener('error', onError, true)
    return () => window.removeEventListener('error', onError, true)
  }, [])

  return null
}
