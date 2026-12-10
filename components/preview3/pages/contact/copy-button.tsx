'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

/** Copies text to the clipboard (as the live contact page does) and says whether it worked. */
export default function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const flash = (s: 'copied' | 'failed') => {
    setState(s)
    setTimeout(() => setState('idle'), 1600)
  }
  return (
    <button
      type="button"
      onClick={() => {
        // Clipboard access can be missing or blocked (insecure page, denied permission)
        if (!navigator.clipboard) return flash('failed')
        navigator.clipboard.writeText(text).then(
          () => flash('copied'),
          () => flash('failed')
        )
      }}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-current/25 px-4 text-[14px] font-semibold transition-colors hover:border-current"
    >
      {state === 'copied' ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      <span aria-live="polite">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed, select the text instead' : label}</span>
    </button>
  )
}
