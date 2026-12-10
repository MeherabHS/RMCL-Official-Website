'use client'

import { useState, useEffect, type ReactNode } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { DEFAULT_PARTNER_LOGO_SIZE_PX, partners } from '@/lib/partners-data'
import { HOMEPAGE_STATS } from '@/lib/stats-data'
import { StatCounter } from '@/components/ui/stat-counter'

// ── Marquee ───────────────────────────────────────────────────────────────────

/** Matches navbar desktop CTA hover glow */
const CTA_HOVER_SHADOW =
  '0 12px 32px rgba(56,189,248,0.32), 0 8px 24px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.2)'

/** Cyan arc with transparent ends — sits above/below the “Trusted by” block */
function TrustedByArc({ flip = false }: { flip?: boolean }) {
  const gradId = flip ? 'rmcl-trust-arc-grad-b' : 'rmcl-trust-arc-grad-a'
  const d = flip ? 'M0 3 Q200 17 400 3' : 'M0 15 Q200 1 400 15'

  return (
    <svg
      className="w-full h-4 sm:h-[18px] shrink-0 block"
      viewBox="0 0 400 18"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="0"
          y1="0"
          x2="400"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#3BB1D9" stopOpacity="0" />
          <stop offset="18%" stopColor="#3BB1D9" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#3BB1D9" stopOpacity="1" />
          <stop offset="82%" stopColor="#3BB1D9" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#3BB1D9" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={d}
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * `bottomRamp` (default true, as on the live homepage) draws the white-to-blue fade into the
 * blue services section. The round 3 preview turns it off because its next section is white.
 */
export default function HeroSection({
  bottomRamp = true,
  textInsetClassName,
  wide = false,
  media,
  place = 'in Bangladesh',
}: {
  /** Replaces the right-hand photo (and its fades); the round 3 preview shows the photo inside the RMCL globe. */
  media?: ReactNode
  /** The headline's gradient place; a round 3 preview cycles it through where RMCL works. */
  place?: ReactNode
  bottomRamp?: boolean
  /** Wider text column (60/40 instead of 55/45) and a wider paragraph; for pages whose text starts further in. */
  wide?: boolean
  /** Horizontal padding of the text column. Default is the live site's; a page with its own content column can align to it. */
  textInsetClassName?: string
} = {}) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setMounted(true)))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    /* Light wrapper — white bg, isolated from dark sections below */
    <div className="bg-white overflow-hidden">
      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section className="relative flex flex-col">
        {/* Subtle dot-grid texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(17,39,85,0.06) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Soft blue radial top-left accent */}
        <div
          className="absolute top-0 left-0 w-[700px] h-[700px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(59,177,217,0.07) 0%, transparent 65%)',
            transform: 'translate(-35%, -35%)',
          }}
        />

        {/* ── Two-column layout ──────────────────────────────────────────── */}
        <div className="relative z-10 flex flex-col lg:flex-row">
          {/* Left — text content */}
          <div
            className={`flex flex-col justify-center w-full ${wide ? 'lg:w-[60%]' : 'lg:w-[55%]'}
                        ${textInsetClassName ?? 'px-6 sm:px-10 lg:pl-16 xl:pl-24'} lg:pr-10
                        pt-32 pb-8 sm:pt-36 lg:pt-24 lg:pb-14`}
          >
            {/* Headline */}
            <h1
  className={`${mounted ? 'rmcl-reveal' : ''}
              text-[clamp(2.25rem,10vw,4rem)] font-bold
              text-[#0d1b2a] leading-[1.06] tracking-tight mb-6`}
  style={mounted ? { animationDelay: '0.18s' } : {}}
>
  Research &amp; Management Consulting{' '}
  {/* A custom place brings its own colour: gradient-clipped text can't fade or blur, so animated letters would stick */}
  {typeof place === 'string' ? (
    <span
      className="text-transparent bg-clip-text"
      style={{
        backgroundImage:
          'linear-gradient(135deg, #2B78B8 0%, #3BB1D9 100%)',
      }}
    >
      {place}
    </span>
  ) : (
    place
  )}
</h1>

            {/* Accent line */}
            <div
              className={`${mounted ? 'rmcl-line-reveal' : ''} w-12 h-[2px] rounded-full mb-6`}
              style={{
                background: 'linear-gradient(to right, #3BB1D9, rgba(43,120,184,0.25))',
                ...(mounted ? { animationDelay: '0.38s' } : {}),
              }}
            />

            {/* Description */}
            <p
              className={`${mounted ? 'rmcl-reveal' : ''}
                          text-[17px] leading-[1.78] text-[#64748b]
                          ${wide ? 'max-w-[640px]' : 'max-w-[510px]'} mb-9`}
              style={mounted ? { animationDelay: '0.54s' } : {}}
            >
              RMCL provides research, monitoring and evaluation, public health, data analytics, policy advisory, technical assistance, digital transformation, and development consulting services for governments, NGOs, academia, development partners, and private-sector organizations in Bangladesh and internationally.
            </p>

            {/* CTA */}
            <div
              className={`${mounted ? 'rmcl-reveal' : ''} mb-12`}
              style={mounted ? { animationDelay: '0.70s' } : {}}
            >
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.02, boxShadow: CTA_HOVER_SHADOW }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl
                           font-semibold text-[14px] tracking-wide text-white transition-shadow duration-200
                           bg-gradient-to-r from-[#38BDF8] to-[#1E90FF]
                           shadow-[0_6px_20px_rgba(30,144,255,0.35),inset_0_1px_0_rgba(255,255,255,0.25)]"
              >
                Commence Consultation
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-150" />
              </motion.a>
            </div>

            {/* HR divider */}
            <div
              className={`${mounted ? 'rmcl-reveal' : ''} w-full h-px mb-8`}
              style={{
                background: 'linear-gradient(to right, rgba(17,39,85,0.10), transparent)',
                ...(mounted ? { animationDelay: '0.84s' } : {}),
              }}
            />

            {/* Metrics — 2×2 on small screens, single row of 4 on lg+ */}
            <div
              className={`${mounted ? 'rmcl-reveal' : ''}
                          grid w-full grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-8`}
              style={mounted ? { animationDelay: '1.00s' } : {}}
            >
              {HOMEPAGE_STATS.map(({ value, suffix, label }) => (
                <div key={label} className="flex flex-col">
                  <StatCounter
                    value={value}
                    suffix={suffix}
                    className="text-[2.1rem]"
                    style={{ color: '#001F3F' }}
                  />
                  <span
                    className="text-[11px] tracking-[0.14em] uppercase font-bold mt-1.5"
                    style={{ color: '#001F3F' }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — architectural image */}
          <div className={`relative w-full h-[45vh] lg:h-auto ${wide ? 'lg:w-[40%]' : 'lg:w-[45%]'} min-h-[45vh] lg:min-h-0 overflow-hidden`}>
            {media ?? (<>
            <Image
              src="/assets/hero-bg-v2.jpeg"
              alt="Modern high-rise office towers — visual context for RMCL global management consulting"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
              style={{ filter: 'brightness(0.90) saturate(0.70)' }}
            />
            {/* Left edge: blends image into white background */}
            <div
              className="absolute inset-y-0 left-0 w-32 pointer-events-none"
              style={{ background: 'linear-gradient(to right, white, transparent)' }}
            />
            {/* Top edge on mobile */}
            <div
              className="absolute inset-x-0 top-0 h-10 pointer-events-none lg:hidden"
              style={{ background: 'linear-gradient(to bottom, white, transparent)' }}
            />
            {/* Bottom edge: blends image into white (marquee / hero floor) — mirrors side fades */}
            <div
              className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
              style={{ background: 'linear-gradient(to bottom, transparent, white)' }}
            />
            </>)}
          </div>
        </div>

        {/* ── Client marquee ─────────────────────────────────────────────── */}
        <HeroMarquee mounted={mounted} />

        {/* ── Transition: white → services blue ───────────────────────────── */}
        {/* This block is the ONLY place where light and dark connect (compact ramp). */}
        {bottomRamp && (
          <div
            className="relative z-10 w-full pointer-events-none"
            style={{
              height: '72px',
              background: 'linear-gradient(to bottom, white 0%, #38BDF8 100%)',
            }}
          />
        )}
      </section>
    </div>
  )
}

/** "Trusted by Global Partners" and the scrolling partner logos; the round 3 blue hero reuses it as is. */
export function HeroMarquee({ mounted = true }: { mounted?: boolean }) {
  return (
        <div
          className={`${mounted ? 'rmcl-reveal' : ''} relative z-10 px-6 pt-5 pb-6`}
          style={mounted ? { animationDelay: '1.18s' } : {}}
        >
          <div className="max-w-4xl mx-auto w-full">
            <TrustedByArc />
            <p className="text-[15px] sm:text-[13px] tracking-[0.28em] uppercase text-center text-black font-bold py-2.5">
              Trusted by Global Partners
            </p>
          </div>

          <div className="overflow-hidden relative mt-6">
            {/* Fade edges */}
            <div
              className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to right, white, transparent)' }}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to left, white, transparent)' }}
            />

            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 35,
                  ease: 'linear',
                },
              }}
              className="flex items-center gap-4 w-max"
            >
              {[...partners, ...partners].map((partner, idx) => {
                const boxPx = partner.logoSize ?? DEFAULT_PARTNER_LOGO_SIZE_PX
                return (
                  <div
                    key={`${partner.name}-${idx}`}
                    className="flex items-center justify-center flex-shrink-0"
                    style={{ width: boxPx, height: boxPx }}
                  >
                    <Image
                      src={partner.logo}
                      alt={partner.alt}
                      width={boxPx}
                      height={boxPx}
                      className="max-h-full max-w-full h-auto w-auto object-contain"
                      style={{ objectPosition: 'center' }}
                    />
                  </div>
                )
              })}
            </motion.div>
          </div>
        </div>
  )
}
