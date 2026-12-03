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

  const spring = useSpring(0, {
    visualDuration: 2,
    bounce: 0,
  })

  const [display, setDisplay] = useState(0)

  useMotionValueEvent(spring, 'change', (latest) => {
    setDisplay(Math.round(latest))
  })

  useEffect(() => {
    if (isInView) {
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