'use client'

import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { homepageServices } from '@/lib/homepage-services-data'
import { resolveServiceLucideIcon } from '@/lib/service-lucide-icons'

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.06 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden py-10 md:py-14 lg:py-16"
      style={{
        background: 'linear-gradient(180deg, #38BDF8 0%, #1E90FF 52%, #1E90FF 100%)',
      }}
    >
      {/* Decorative accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.018,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          backgroundPosition: '0 1px, 0 0',
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.22) 0%, transparent 62%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div
          className={`${isVisible ? 'rmcl-reveal' : ''} text-center mb-8 md:mb-10`}
          style={isVisible ? { animationDelay: '0.1s' } : {}}
        >
          <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.1] tracking-tight mb-5">
            <span className="text-white">Specialized Consulting </span>
            <span className="text-[#112755]">Across Critical Sectors</span>
          </h2>
          <p className="text-[15px] text-white/75 max-w-xl mx-auto leading-[1.75]">
            From applied research through monitoring, analytics, and digital systems — we pair
            rigorous methods with practical delivery support across the project lifecycle.
          </p>
        </div>

        {/* Services Grid — full-width cells on mobile; wrappers stretch cards to column width */}
        <div
          className={`${isVisible ? 'rmcl-reveal' : ''} grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8 md:mb-10`}
          style={isVisible ? { animationDelay: '0.3s' } : {}}
        >
          {homepageServices.map((item) => {
            const Icon = resolveServiceLucideIcon(item.icon)
            const tagLabels = item.tags
            const detailHref =
              item.id === 'research'
                ? '/services/research'
                : item.id === 'technical-assistance'
                  ? '/services/technical-assistance-project-management'
                  : item.id === 'training-capacity'
                    ? '/services/training-capacity-development'
                    : item.id === 'data-analytics'
                      ? '/services/data-analytics-reporting'
                      : item.id === 'monitoring-evaluation'
                        ? '/services/monitoring-evaluation'
                        : item.id === 'policy-strategic'
                          ? '/services/policy-development-strategic-advisory'
                          : item.id === 'digital-ict'
                            ? '/services/digital-transformation-ict-solutions'
                             : item.id === 'baseline-assessments'
                               ? '/service-lines/baseline-assessments'
                             :null
            const isLinked = detailHref != null

            const card = (
              <motion.div
                whileHover={{
                  y: -5,
                  borderColor: 'rgba(56,189,248,0.62)',
                  boxShadow: '0 18px 42px rgba(24,61,120,0.14)',
                }}
                transition={{ type: 'spring', bounce: 0.25, duration: 0.4 }}
                className={`flex w-full min-w-0 max-w-none min-h-0 flex-col rounded-2xl border border-white/50 p-6
                           md:h-full
                           bg-white/70 backdrop-blur-xl shadow-lg shadow-blue-900/10
                           max-md:h-auto
                           ${isLinked ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <div
                  className="flex shrink-0 items-center justify-center self-start w-11 h-11 rounded-xl mb-4
                             bg-[#38BDF8]/10 border border-[#38BDF8]/25 md:mb-5"
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#1E90FF]" strokeWidth={2} aria-hidden />
                </div>

                <h3 className="text-[#112755] font-bold text-[16px] mb-2 md:mb-3 leading-snug shrink-0">
                  {item.title}
                </h3>

                <p className="text-[13px] leading-[1.75] text-[#112755]/70 shrink-0">{item.description}</p>

                <div className="mt-3 flex flex-wrap gap-1.5 shrink-0 md:mt-4">
                  {tagLabels.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] tracking-wide px-2 py-0.5 rounded-full
                                 bg-[#38BDF8]/10 text-[#112755]/80 border border-[#38BDF8]/25"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {isLinked ? (
  <div className="mt-5 pt-0 sm:mt-auto sm:pt-6">
    <p className="text-[12px] font-medium text-[#1E90FF] group-hover:underline">
      {item.id === 'research'
        ? 'View research services →'
        : item.id === 'technical-assistance'
          ? 'View technical assistance & PM →'
          : item.id === 'training-capacity'
            ? 'View training & capacity development →'
            : item.id === 'data-analytics'
              ? 'View data analytics & reporting →'
              : item.id === 'monitoring-evaluation'
                ? 'View monitoring & evaluation →'
                : item.id === 'policy-strategic'
                  ? 'View policy & strategic advisory →'
                  : item.id === 'digital-ict'
                    ? 'View digital transformation & ICT →'
                    : 'View baseline, midline & endline assessments →'}
    </p>
  </div>
) : null}
              </motion.div>
            )

            if (isLinked && detailHref) {
              return (
                <Link
                  key={item.id}
                  href={detailHref}
                  className="group flex w-full min-w-0 max-w-none max-md:h-auto md:h-full md:min-h-0 rounded-2xl focus:outline-none focus-visible:ring-2
                           focus-visible:ring-white/90 focus-visible:ring-offset-2
                           focus-visible:ring-offset-[#38BDF8]"
                >
                  {card}
                </Link>
              )
            }

            return (
              <div key={item.id} className="flex w-full min-w-0 max-w-none max-md:h-auto md:h-full md:min-h-0">
                {card}
              </div>
            )
          })}
        </div>

        {/* Meet the Team CTA */}
        <div
          className={`${isVisible ? 'rmcl-reveal' : ''} text-center`}
          style={isVisible ? { animationDelay: '0.55s' } : {}}
        >
          <div className="inline-flex flex-col items-center gap-5">
            <p className="text-[13px] text-white/75 tracking-wide">
              Driven by{' '}
              <span className="font-semibold text-white">40+ specialist researchers</span>{' '}
              and senior consultants across {homepageServices.length} core service lines
            </p>
            <Link href="/team">
              <motion.button
                whileHover={{
                  scale: 1.03,
                  boxShadow: '0 14px 32px rgba(24,61,120,0.16)',
                }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 px-8 py-3.5 font-semibold text-[13px] rounded-2xl
                           tracking-wide transition-all duration-300
                           bg-white text-[#112755] hover:bg-white/90
                           border border-white/60 shadow-lg shadow-blue-900/10"
              >
                Meet Our Consulting Team
                <ArrowRight className="h-4 w-4 text-[#112755]" />
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
