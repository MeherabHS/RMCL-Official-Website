'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

// Where RMCL works: offices in Dhaka and Nairobi, assignments beyond both. Keep each about as long as
// "in Bangladesh" so the headline doesn't re-wrap ("internationally" is too long, hence "worldwide")
const PLACES = ['in Bangladesh', 'in Kenya', 'in East Africa', 'worldwide']

/**
 * The hero headline's place, cycling. The leaving phrase is pulled right, toward the globe, letter by
 * letter from its last letter; the next slides in from the left. The first place is what the server renders.
 * Reduced motion: the first place, static.
 * `gradient` colours the letters from the first colour to the second, left to right (one solid colour per
 * letter, so the fade and blur still work, which gradient-clipped text would not allow).
 */
export function ShiftingPlace({
  startAfter = 4500,
  every = 3500,
  gradient,
}: {
  startAfter?: number
  every?: number
  gradient?: [string, string]
}) {
  const still = useReducedMotion()
  const [i, setI] = useState(0)

  useEffect(() => {
    if (still) return
    let interval: number | undefined
    const next = () => setI((n) => (n + 1) % PLACES.length)
    // Waits for the hero intro and the headline's rise before the first change
    const start = window.setTimeout(() => {
      next()
      interval = window.setInterval(next, every)
    }, startAfter)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(interval)
    }
  }, [still, startAfter, every])

  const place = PLACES[still ? 0 : i]
  return (
    // Own line below lg: on narrow screens a short place ("in Kenya") would join the line above and the headline would jump
    <span className="relative flex whitespace-nowrap lg:inline-flex">
      {/* popLayout: the leaving phrase is taken out of the flow, so both overlap while they swap.
          The letters are the real heading text (no hidden duplicate): the server HTML reads "in Bangladesh",
          and a hidden copy would make search engines read the place twice. */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={place} className="inline-block">
          {[...place].map((ch, k, all) => (
            <motion.span
              key={k}
              className="relative whitespace-pre"
              style={gradient && { color: `color-mix(in srgb, ${gradient[1]} ${Math.round((k / Math.max(all.length - 1, 1)) * 100)}%, ${gradient[0]})` }}
              initial={{ left: -24, opacity: 0, filter: 'blur(6px)' }}
              animate={{
                left: 0,
                opacity: 1,
                filter: 'blur(0px)',
                transition: { delay: 0.12 + k * 0.035, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
              }}
              exit={{
                left: 90,
                opacity: 0,
                filter: 'blur(10px)',
                // Last letter (nearest the globe) goes first
                transition: { delay: (all.length - 1 - k) * 0.025, duration: 0.4, ease: [0.7, 0, 0.84, 0] },
              }}
            >
              {ch}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
