'use client'

import { useState, useEffect, useRef, type CSSProperties } from 'react'
import { useInView, useSpring, useMotionValueEvent } from 'framer-motion'
import { cn } from '@/lib/utils'

export type StatCounterProps = {
  value: number
  suffix: string
  className?: string
  style?: CSSProperties
}

/**
 * Counts from 0 → value when the element enters the viewport.
 * Only one numeric value exists in the DOM to avoid duplicate
 * crawler-visible text such as "56+0+".
 */
export function StatCounter({
  value,
  suffix,
  className,
  style,
}: StatCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)

  const isInView = useInView(ref, {
    once: true,
    amount: 0.45,
    margin: '0px 0px -12% 0px',
  })

  const spring = useSpring(value, {
    visualDuration: 2,
    bounce: 0,
  })

  // Server HTML (what crawlers and no-JS readers get) shows the real value, not 0.
  const [display, setDisplay] = useState(value)
  const armed = useRef(false)

  useMotionValueEvent(spring, 'change', (latest) => {
    setDisplay(Math.round(latest))
  })

  // On the client, when motion is allowed and the number is still off screen,
  // drop to 0 (the spring's change event updates the display) so it can count
  // up once it scrolls into view.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || isInView) return
    armed.current = true
    spring.jump(0)
    // Runs once after mount; isInView is read only for its initial value.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (isInView && armed.current) {
      spring.set(value)
    }
  }, [isInView, value, spring])

  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-baseline font-bold leading-none tracking-tight tabular-nums',
        className
      )}
      style={{
        minWidth: `${String(value).length + suffix.length}ch`,
        ...style,
      }}
      aria-label={`${value}${suffix}`}
    >
      <span aria-hidden="true">
        {display}
        {suffix}
      </span>
    </span>
  )
}