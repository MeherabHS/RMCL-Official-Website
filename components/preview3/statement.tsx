'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

const TEXT =
  'Since 2018 we have delivered 56+ research, evaluation and advisory assignments for 30+ clients, from national HIV mapping to farmer smart-card policy, across Bangladesh and Kenya.'

function Word({ word, i, n, progress }: { word: string; i: number; n: number; progress: MotionValue<number> }) {
  const start = i / n
  const opacity = useTransform(progress, [start - 0.08, start + 0.02], [0.16, 1])
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{' '}
    </motion.span>
  )
}

/** The dealt moment: the statement fills in word by word as it crosses the screen. */
function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = TEXT.split(' ')
  if (still) {
    return (
      <p ref={ref} className="display max-w-[22ch] text-[clamp(1.8rem,3.6vw,3.4rem)] font-semibold !leading-[1.04] text-[#071A3D]">
        {TEXT}
      </p>
    )
  }
  return (
    <p ref={ref} className="display max-w-[22ch] text-[clamp(1.8rem,3.6vw,3.4rem)] font-semibold !leading-[1.04] text-[#071A3D]">
      {words.map((w, i) => (
        <Word key={i} word={w} i={i} n={words.length} progress={scrollYProgress} />
      ))}
    </p>
  )
}

export default function Intro() {
  return (
    <section aria-labelledby="r3-who-title" className="r3-aurora">
      {/* Statement and numbers */}
      <div className="r3-wrap grid items-center gap-12 pb-8 pt-14 md:pb-10 md:pt-16 lg:grid-cols-[1fr_0.72fr] lg:gap-16">
        <div>
          <p id="r3-who-title" className="r3-label mb-8 text-[#0B63CE]">Who we are</p>
          <Statement />
        </div>
        <div className="relative hidden lg:block">
          <div className="r3-zoom-frame relative isolate aspect-[4/3] overflow-hidden rounded-[20px]">
            <Image
              src="/assets/about-use2.png"
              alt="RMCL office wall reading: together we deliver results where data drives decisions"
              fill
              sizes="(min-width: 1024px) 34vw, 0px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

    </section>
  )
}
