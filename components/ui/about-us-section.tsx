'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { HOMEPAGE_STATS } from '@/lib/stats-data'
import { StatCounter } from '@/components/ui/stat-counter'

interface AboutTile {
  slug: string
  title: string
  description: string
  image: string
  href: string
  tags: string[]
}

const aboutTiles: AboutTile[] = [
  {
    slug: 'public-health',
    title: 'Public Health & Epidemiology',
    description:
      'RMCL supports national and sub-national public health research, including HIV, SRHR, prison health, drug use, immunization, health systems, and population-based studies.',
    image: '/assets/im1.png',
    href: '/services/public-health',
    tags: ['HIV/SRHR', 'Health Systems', 'Epidemiology'],
  },
  {
    slug: 'livelihood',
    title: 'Livelihoods & Social Protection',
    description:
      'RMCL conducts livelihood assessments, social protection evaluations, poverty and vulnerability analysis, resilience studies, and programme learning for development partners.',
    image: '/assets/im2.png',
    href: '/services/livelihood',
    tags: ['Livelihoods', 'Resilience', 'Evaluation'],
  },
  {
    slug: 'agriculture-rural-transformation',
    title: 'Agriculture & Rural Transformation',
    description:
      'RMCL provides evidence for farmer services, rural transformation, digital agriculture, smart card systems, stakeholder engagement, and agriculture policy implementation.',
    image: '/assets/im3.png',
    href: '/services/agriculture-rural-transformation',
    tags: ['Farmers', 'Digital Agriculture', 'Policy'],
  },
  {
    slug: 'environment-climate',
    title: 'Climate & Environmental Health',
    description:
      'RMCL supports climate resilience, environmental health, adaptation planning, community vulnerability assessment, youth-led climate research, and green transition evidence.',
    image: '/assets/im4.png',
    href: '/services/environment-climate',
    tags: ['Climate', 'Environment', 'Adaptation'],
  },
  {
    slug: 'technology',
    title: 'Digital Systems & Data Intelligence',
    description:
      'RMCL strengthens MIS, digital monitoring systems, dashboards, data quality frameworks, analytics, ICT-enabled project management, and technology-supported decision-making.',
    image: '/assets/im5.png',
    href: '/services/digital-transformation-ict-solutions',
    tags: ['MIS', 'Dashboards', 'Analytics'],
  },
  {
    slug: 'education-tvet-skills',
    title: 'Education, TVET & Skills Development',
    description:
      'RMCL works on education, TVET, workforce readiness, labour market assessments, skills development, child protection, and inclusive learning systems research.',
    image: '/assets/im6.png',
    href: '/services/training-capacity-development',
    tags: ['Education', 'TVET', 'Skills'],
  },
]

const competencies = [
  'Evidence-based policy frameworks',
  'Large-scale field implementation',
  'Mixed-methods evaluation',
  'Government and donor engagement',
]

export default function AboutUsSection() {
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
      { threshold: 0.08 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1E90FF] py-10 md:py-12 lg:py-14"
    >
      <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-8 lg:px-12">
        {/* Heading */}
        <div
          className={`${isVisible ? 'rmcl-reveal' : ''} mb-7 lg:mb-8`}
          style={isVisible ? { animationDelay: '0.1s' } : {}}
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
            <h2 className="max-w-[780px] text-[32px] font-bold leading-[1.05] tracking-tight text-white sm:text-[40px] lg:text-[52px]">
              Rigorous Research,Evaluation &amp;{' '}
              <span className="text-[#112755]">Strategic Intelligence.</span>{' '}
              Measurable Impact.
            </h2>

            <p className="max-w-[420px] text-[13.5px] leading-[1.7] text-white/90 lg:text-right">
              RMCL has delivered 56+ research, evaluation, and consulting assignments
  across public health, agriculture, social protection, livelihoods,
  education, climate, digital transformation, and policy advisory.
            </p>
          </div>

          <div className="mt-5 h-[2px] w-12 rounded-full bg-[#38BDF8]" />
        </div>

        {/* Main Layout */}
        <div
          className={`${isVisible ? 'rmcl-reveal' : ''} grid grid-cols-1 gap-5 xl:grid-cols-[320px_1fr] xl:items-start`}
          style={isVisible ? { animationDelay: '0.15s' } : {}}
        >
          {/* Left Panel */}
          <div className="relative h-[430px] overflow-hidden rounded-[18px] sm:h-[500px] xl:h-[590px]">
            <Image
              src="/assets/about-use2.png"
              alt="RMCL Research Intelligence"
              fill
              sizes="(max-width: 1280px) 100vw, 340px"
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#061529]/95 via-[#061529]/45 to-transparent" />

            <div className="absolute left-5 top-5 rounded-xl border border-[#38BDF8]/30 bg-[#07162B]/70 px-4 py-3 backdrop-blur-md">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#38BDF8]">
                Est. 2018
              </p>
              <p className="text-[24px] font-bold leading-none text-white">
                8 Years
              </p>
              <p className="mt-1 text-[11px] text-white/65">
                of Research Excellence
              </p>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <h3 className="mb-3 text-[18px] font-bold text-white">
                Research &amp; Management
              </h3>

              <p className="mb-5 text-[13px] leading-[1.65] text-white/75">
                Advancing evidence-based policy and strategic intelligence
                across global health, economics, and social development.
              </p>

              <div className="grid grid-cols-1 gap-2">
                {competencies.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                    <span className="text-[12px] font-medium text-white/80">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Cards */}
          <div className="grid grid-cols-1 content-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {aboutTiles.map((item) => (
              <Link key={item.slug} href={item.href} className="group block">
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{
                    type: 'spring',
                    stiffness: 220,
                    damping: 20,
                  }}
                  className="flex h-[270px] flex-col overflow-hidden rounded-[14px] bg-[#D8ECFA] shadow-sm sm:h-[300px] lg:h-[285px]"
                >
                  <div className="relative h-[95px] w-full overflow-hidden sm:h-[110px] lg:h-[105px]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="mb-2 text-[15px] font-bold leading-snug text-[#112755]">
                      {item.title}
                    </h3>

                    <p className="flex-1 overflow-hidden text-[12px] leading-[1.55] text-[#112755]/75">
                      {item.description}
                    </p>

                    <div className="mt-3">
                      <span className="text-[12.5px] font-semibold text-[#1E90FF]">
                        Learn more →
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div
          className={`${isVisible ? 'rmcl-reveal' : ''} mt-6 lg:mt-8`}
          style={isVisible ? { animationDelay: '0.3s' } : {}}
        >
          <div className="grid grid-cols-2 overflow-hidden rounded-[18px] border border-white/40 bg-white/80 shadow-lg shadow-blue-900/10 backdrop-blur-xl md:grid-cols-4">
            {HOMEPAGE_STATS.map(({ value, suffix, label }, idx) => (
              <div
                key={label}
                className="relative px-4 py-5 text-center md:py-6"
                style={{
                  borderRight:
                    idx < HOMEPAGE_STATS.length - 1
                      ? '1px solid rgba(17,39,85,0.14)'
                      : 'none',
                }}
              >
                <StatCounter
                  value={value}
                  suffix={suffix}
                  className="text-[2.2rem] text-[#1E90FF] md:text-[2.5rem]"
                />
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#112755]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}