'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from './r3-link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { P } from './photos'
import { RmclGlobe } from './globe'

const SECTORS = [
  {
    title: 'Public health & epidemiology',
    body: 'National and sub-national studies on HIV, SRHR, prison health, drug use, immunisation and health systems.',
    photo: P.healthWorker.src,
    alt: P.healthWorker.alt,
    href: '/services/public-health',
  },
  {
    title: 'Livelihoods & social protection',
    body: 'Livelihood assessments, social protection evaluations, poverty and vulnerability analysis, resilience studies.',
    photo: P.household.src,
    alt: P.household.alt,
    href: '/services/livelihood',
  },
  {
    title: 'Agriculture & rural transformation',
    body: 'Evidence for farmer services, digital agriculture, smart card systems and agriculture policy.',
    photo: P.ricePlanting.src,
    alt: P.ricePlanting.alt,
    href: '/services/agriculture-rural-transformation',
  },
  {
    title: 'Climate & environmental health',
    body: 'Climate resilience, adaptation planning and community vulnerability assessment.',
    photo: P.flood.src,
    alt: P.flood.alt,
    href: '/services/environment-climate',
  },
  {
    title: 'Digital systems & data',
    body: 'MIS, digital monitoring systems, dashboards, data quality frameworks and analytics.',
    photo: P.systemsDesign.src,
    alt: P.systemsDesign.alt,
    href: '/services/digital-transformation-ict-solutions',
  },
  {
    title: 'Education, TVET & skills',
    body: 'Education, TVET, labour market assessments, skills development and inclusive learning systems.',
    photo: P.classroom.src,
    alt: P.classroom.alt,
    href: '/services/training-capacity-development',
  },
]

/** The second dealt moment: a pinned photograph that changes as each sector reaches the middle of the screen. */
export default function Sectors() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])
  const still = useReducedMotion()

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
        })
      },
      { rootMargin: '-50% 0px -50% 0px' }
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const s = SECTORS[active]

  return (
    // overflow-clip (not hidden): crops the globe without breaking the sticky photo below
    <section id="sectors" aria-labelledby="r3-sectors-title" className="r3-on-blue relative scroll-mt-20 overflow-clip bg-[#1E90FF] text-white">
      {/* RMCL globe, pinned on screen while the sectors scroll past (like the photo), then leaves with the section.
          The absolute layer spans the whole section; the sticky child inside it holds the globe in the viewport. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-screen overflow-hidden">
          <RmclGlobe className="absolute -right-[22%] top-[12vh] h-[70vh] w-auto opacity-[0.14] sm:-right-[8%] lg:-right-[3%] lg:top-[10vh] lg:h-[82vh] lg:opacity-[0.2]" />
        </div>
      </div>
      <div className="r3-wrap relative pt-14 md:pt-20">
        <h2 id="r3-sectors-title" className="display max-w-[14ch] text-[clamp(2.2rem,4.6vw,4.4rem)] font-bold">
          Six sectors where <span className="serif font-normal text-[#071A3D]">evidence</span> counts
        </h2>
      </div>

      <div className="r3-wrap relative grid gap-10 pb-12 pt-10 md:pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        {/* Pinned photograph (large screens) */}
        <div className="relative hidden lg:block">
          <div className="sticky top-[12vh] h-[76vh] overflow-hidden rounded-[24px] bg-[#0F6FE0]">
            <AnimatePresence initial={false}>
              <motion.div
                key={s.photo}
                className="absolute inset-0"
                initial={still ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image src={s.photo} alt={s.alt} fill sizes="(min-width: 1024px) 48vw, 0px" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <p aria-hidden className="display absolute bottom-6 left-7 text-[5.5rem] font-bold text-white mix-blend-overlay tabular-nums">
              {String(active + 1).padStart(2, '0')}
            </p>
          </div>
        </div>

        <ol className="grid">
          {SECTORS.map((sec, i) => (
            <li
              key={sec.href + sec.title}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el
              }}
              className={`flex flex-col justify-center border-t border-white/35 py-10 transition-opacity duration-500 lg:min-h-[40vh] lg:py-0 ${
                i === active ? 'lg:opacity-100' : 'lg:opacity-70'
              }`}
            >
              <div className="r3-zoom-frame relative mb-6 aspect-[3/2] overflow-hidden rounded-[18px] lg:hidden">
                <Image src={sec.photo} alt={sec.alt} fill sizes="(max-width: 1024px) 100vw, 0px" className="object-cover" />
              </div>
              <span className="text-[14px] font-semibold tabular-nums text-[#071A3D]">{String(i + 1).padStart(2, '0')} / 06</span>
              <h3 className="display mt-3 text-[clamp(2rem,3.8vw,3.6rem)] font-bold !leading-[1]">{sec.title}</h3>
              <p className="mt-5 max-w-[30rem] text-[18px] leading-[1.6] text-[#071A3D]">{sec.body}</p>
              <Link href={sec.href} className="r3-link mt-6 inline-flex min-h-11 items-center gap-2 self-start text-[16px] font-semibold text-[#071A3D]">
                Explore this sector<span className="sr-only">: {sec.title}</span> <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
