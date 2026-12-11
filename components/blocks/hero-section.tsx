'use client'

import { useState, useEffect, type ReactNode } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { ButtonLink } from '@/components/preview3/ui'
import { DEFAULT_PARTNER_LOGO_SIZE_PX, partners } from '@/lib/partners-data'
import { HOMEPAGE_STATS } from '@/lib/stats-data'
import { StatCounter } from '@/components/ui/stat-counter'

// Hero image mask (stretched to the box): the shape runs past the top and right edges so only the curved side gets the blur;
// it sits ~3 blur radii inside the left and bottom edges, or the box cuts the fade off into a hard line
const HERO_SHIELD_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><filter id='f' x='-20%' y='-20%' width='140%' height='140%'><feGaussianBlur stdDeviation='0.9'/></filter><path filter='url(#f)' d='M4,-10 H110 V97 H60 A56,32 0 0 1 4,65 Z'/></svg>`,
)}")`

// ── Marquee ───────────────────────────────────────────────────────────────────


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
  place = 'in Bangladesh',
}: {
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
  {/* The place in brand blue (a custom place, like the cycling one, inherits it) */}
  <span className="text-[#1E90FF]">{place}</span>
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

            {/* CTAs: the header's "Start a project" already links to /contact on every page, so the hero offers the
                two kinds of proof buyers check first, the people and the work. Same pill buttons as the header,
                filling with a liquid wave on hover (.r3-btn in components/preview3/r3.css). */}
            <div
              className={`${mounted ? 'rmcl-reveal' : ''} mb-12 flex flex-wrap items-center gap-4`}
              style={mounted ? { animationDelay: '0.70s' } : {}}
            >
              <ButtonLink href="/team" variant="blue">
                Meet our team
              </ButtonLink>
              <ButtonLink href="/case-studies" variant="outline">
                See our work
              </ButtonLink>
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
                    className="text-[12px] tracking-[0.12em] uppercase font-bold mt-1.5"
                    style={{ color: '#001F3F' }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — architectural image */}
          {/* Half-shield mask: top and right stay square against the page edges, the left side curves down into the bottom-right corner, with a slight blurred fade along the curve */}
          <div
            // Stacked (below lg): a square, so the portrait photo shows the whole values wall, with a soft top fade since it sits mid-page.
            // From xl, a negative margin pulls the image under the text column's right padding so the curve starts where the text ends (below xl it would cover the paragraph)
            className={`relative w-full aspect-square max-h-[80vh] lg:aspect-auto lg:max-h-none lg:h-auto ${wide ? 'lg:w-[40%] xl:w-[45%]' : 'lg:w-[45%] xl:w-[50%]'} xl:-ml-[5%] overflow-hidden [--hero-top-fade:14%] lg:[--hero-top-fade:0%]`}
            style={{
              maskImage: `${HERO_SHIELD_MASK}, linear-gradient(to bottom, transparent, #000 var(--hero-top-fade))`,
              WebkitMaskImage: `${HERO_SHIELD_MASK}, linear-gradient(to bottom, transparent, #000 var(--hero-top-fade))`,
              maskSize: '100% 100%',
              WebkitMaskSize: '100% 100%',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in',
            }}
          >
            <Image
              src="/assets/hero-bg-v2.jpeg"
              alt="Modern high-rise office towers — visual context for RMCL global management consulting"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 45vw"
              // A little low: SUSTAINABILITY clears the bottom sweep, TRUST stays below the navbar.
              // lg (narrow, tall box) crops the sides, so align right to keep the values words; from xl align left to keep the sign clear of the curve
              className="object-cover object-[left_65%] lg:object-[right_65%] xl:object-[left_65%]"
              style={{ filter: 'brightness(0.90) saturate(0.70)' }}
            />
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
