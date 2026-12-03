'use client'

import Link from 'next/link'
import { useRef, useState, type KeyboardEvent } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight } from 'lucide-react'

export type ChainStage = {
  id: string
  name: string
  question: string
  text: string
  services: { title: string; description: string }[]
  example: { title: string; summary: string; meta: string[]; href: string }
}

/**
 * Signature of direction D: RMCL's services laid along a programme's results chain.
 * Accessible tabs (arrow keys, Home/End), one stage open at a time.
 */
export default function ResultsChain({ stages }: { stages: ChainStage[] }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const stage = stages[active]

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = stages.length - 1
    const next =
      e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null
    if (next === null) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="grid gap-0">
      <div role="tablist" aria-label="Programme stages" className="relative grid grid-cols-2 border-y border-rm-line md:grid-cols-4">
        {stages.map((s, i) => {
          const selected = i === active
          return (
            <button
              key={s.id}
              ref={(el) => { tabs.current[i] = el }}
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={selected}
              aria-controls={`panel-${s.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`group relative grid min-h-[104px] content-start gap-1 border-rm-line px-4 py-5 text-left transition-colors duration-200 md:px-6 ${i % 2 === 0 ? 'border-r' : 'md:border-r'} ${i < 2 ? 'border-b md:border-b-0' : ''} ${i === stages.length - 1 ? 'md:border-r-0' : ''} ${selected ? 'bg-white' : 'hover:bg-white/60'}`}
            >
              <span className="flex items-center gap-3 font-rm-display text-rm-sm font-semibold text-rm-mute">
                <span className="tnum">{String(i + 1).padStart(2, '0')}</span>
                {i < stages.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 text-rm-soft md:block" aria-hidden />
                )}
              </span>
              <span className={`font-rm-display text-rm-2xl font-semibold leading-none ${selected ? 'text-rm-navy' : 'text-rm-ink/80 group-hover:text-rm-navy'}`}>
                {s.name}
              </span>
              <span className="text-rm-sm text-rm-mute">{s.question}</span>
              {selected && (
                <motion.span
                  layoutId="chain-marker"
                  className="absolute inset-x-0 -bottom-px grid gap-[3px]"
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  aria-hidden
                >
                  <span className="h-[3px] bg-rm-sky" />
                  <span className="h-[3px] bg-rm-sky" />
                  <span className="h-[3px] bg-rm-sky" />
                </motion.span>
              )}
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={stage.id}
          role="tabpanel"
          id={`panel-${stage.id}`}
          aria-labelledby={`tab-${stage.id}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-10 bg-white px-4 py-10 md:grid-cols-[1.1fr_1fr] md:px-6 lg:gap-16"
        >
          <div className="grid content-start gap-6">
            <p className="max-w-[52ch] text-rm-lg leading-relaxed text-rm-ink">{stage.text}</p>
            <ul className="grid gap-0 border-t border-rm-line">
              {stage.services.map((s) => (
                <li key={s.title} className="grid gap-1 border-b border-rm-line py-4">
                  <span className="font-rm-display text-rm-lg font-semibold text-rm-navy">{s.title}</span>
                  <span className="text-rm-sm text-rm-mute">{s.description}</span>
                </li>
              ))}
            </ul>
          </div>
          <article className="grid content-start gap-4 self-start border border-rm-line bg-rm-paper p-6">
            <p className="text-rm-sm font-medium text-rm-mute">Example from our work</p>
            <h3 className="font-rm-display text-rm-xl font-semibold leading-tight text-rm-navy">{stage.example.title}</h3>
            <p className="text-rm-sm leading-relaxed text-rm-ink">{stage.example.summary}</p>
            <dl className="grid gap-2 border-t border-rm-line pt-4 text-rm-sm">
              {stage.example.meta.map((m) => (
                <dd key={m} className="text-rm-mute">{m}</dd>
              ))}
            </dl>
            <Link href={stage.example.href} className="rm-link inline-flex w-fit items-center gap-1.5 font-semibold">
              Read the case study <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </article>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
