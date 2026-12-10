import { HeroMarquee } from '@/components/blocks/hero-section'
import { StatCounter } from '@/components/ui/stat-counter'
import { HOMEPAGE_STATS } from '@/lib/stats-data'
import { GLOBE_TILES, GLOBE_VIEWBOX, GlobePhoto } from './globe'
import { P } from './photos'
import { Accent, ButtonLink } from './ui'
import { ShiftingPlace } from './shifting-place'

const PHOTO = P.officeValues
const SIZES = '(max-width: 1024px) 60vw, 34vw'

/**
 * Round 3 homepage hero, option 2: the intro becomes the hero. A bright blue screen builds the RMCL
 * globe tile by tile, the office photograph fills the tiles, and the globe glides into its place on
 * the right of a blue hero band while the text rises in. CSS only (.r3-bh in r3.css); the band and the
 * intro read the same size and position variables, so the intro globe lands exactly on the hero's.
 * Reduced motion: no intro, the hero shows at once. The partner marquee below is the live site's, unchanged.
 * shortcut: the text waits ~2.2s for the intro on every visit; gate the intro with sessionStorage if that tires.
 */
export function BlueHero() {
  const rise = (i: number) => ({ animationDelay: `${2.25 + i * 0.08}s` })
  return (
    <>
      {/* Wrapper is <main>'s first block, so the header stays transparent until the blue band scrolls away */}
      <div className="r3-bh">
        <section aria-labelledby="r3-hero-title" className="r3-bh-band relative overflow-hidden bg-[#1E90FF] text-white lg:flex lg:items-center">
          <div aria-hidden className="r3-bh-globe">
            <GlobePhoto src={PHOTO.src} alt="" sizes={SIZES} className="h-full" clipId="r3-bh-globe" />
          </div>
          {/* Top padding clears the 76px header, so a band that grows never puts text under it */}
          <div className="r3-wrap relative w-full pb-12 lg:pb-14 lg:pt-[112px]">
            <div className="lg:max-w-[54%] xl:max-w-[60%]">
              <h1 id="r3-hero-title" style={rise(0)} className="r3-bh-in display text-[clamp(2.3rem,4.4vw,4.1rem)] font-bold">
                Research &amp; Management Consulting <Accent t="blue"><ShiftingPlace /></Accent>
              </h1>
              <p style={rise(1)} className="r3-bh-in mt-6 max-w-[40rem] text-[clamp(1.02rem,1.25vw,1.15rem)] leading-[1.65] text-[#071A3D]">
                RMCL provides research, monitoring and evaluation, public health, data analytics, policy advisory, technical
                assistance, digital transformation, and development consulting services for governments, NGOs, academia,
                development partners, and private-sector organizations in Bangladesh and internationally.
              </p>
              <div style={rise(2)} className="r3-bh-in mt-9">
                <ButtonLink href="/preview/r3/contact" variant="light">
                  Commence Consultation
                </ButtonLink>
              </div>
              <dl style={rise(3)} className="r3-bh-in mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/35 pt-8 sm:grid-cols-4">
                {HOMEPAGE_STATS.map(({ value, suffix, label }) => (
                  // Number first visually, label (dt) first in the markup; justify-end keeps numbers top-aligned when a label wraps
                  <div key={label} className="flex flex-col-reverse justify-end">
                    <dt className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#071A3D]">{label}</dt>
                    <dd>
                      <StatCounter value={value} suffix={suffix} className="text-[2.1rem]" style={{ color: '#fff' }} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* The intro: fixed over everything, never blocks clicks, gone after ~2.6s */}
        <div aria-hidden className="r3-bh-intro">
          <div className="r3-bh-intro-globe">
            <svg viewBox={GLOBE_VIEWBOX} className="absolute inset-0 h-full w-full" fill="#fff" focusable="false">
              {GLOBE_TILES.map((d, i) => (
                <path key={i} d={d} className="r3-bh-tile" style={{ animationDelay: `${0.1 + i * 0.04}s` }} />
              ))}
            </svg>
            <div className="r3-bh-intro-photo absolute inset-0">
              <GlobePhoto src={PHOTO.src} alt="" sizes={SIZES} className="h-full" clipId="r3-bh-intro-globe" />
            </div>
          </div>
        </div>
      </div>

      {/* The marquee stays on white (several partner logos have white boxes baked in), then fades into the
          base colour the .r3-aurora sections start on, so it runs into "Who we are" with no seam */}
      <div className="overflow-hidden bg-white">
        <HeroMarquee />
        <div aria-hidden className="h-20 bg-gradient-to-b from-white to-[#f3f7fc]" />
      </div>
    </>
  )
}
