'use client'

import Image from 'next/image'
import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'

// ── Static fallback data (used only before CMS is initialized) ────────────────
// Slugs must match keys in lib/insights-data.ts
const staticInsights = [
  {
    slug: 'drug-use-trends-in-bangladesh-key-findings',
    category: 'Research Insight',
    title: 'Drug Use Trends in Bangladesh: Key Findings',
    description:
      'Analysis of national drug use patterns and implications for policy and intervention strategies.',
    image: '/assets/img1.png',
  },
  {
    slug: 'hiv-key-population-mapping-strategic-implications',
    category: 'Research Insight',
    title: 'HIV Key Population Mapping: Strategic Implications',
    description:
      'Insights from national mapping studies to improve targeted HIV prevention and service delivery.',
    image: '/assets/img2.png',
  },
  {
    slug: 'data-quality-challenges-in-national-surveys',
    category: 'Research Insight',
    title: 'Data Quality Challenges in National Surveys',
    description:
      'Key risks in large-scale survey systems and approaches to strengthen data reliability.',
    image: '/assets/img3.png',
  },
  {
    slug: 'optimizing-immunization-data-systems',
    category: 'Case Snapshot',
    title: 'Optimizing Immunization Data Systems (EPI)',
    description:
      'Improving data accuracy and monitoring frameworks for national immunization programs.',
    image: '/assets/img4.png',
  },
  {
    slug: 'agriculture-baseline-study-lessons-learned',
    category: 'Case Snapshot',
    title: 'Agriculture Baseline Study: Lessons Learned',
    description: 'Field-level insights from large-scale baseline surveys in agricultural systems.',
    image: '/assets/img5.png',
  },
  {
    slug: 'strengthening-drug-monitoring-systems',
    category: 'Policy Brief',
    title: 'Strengthening Drug Monitoring Systems in Bangladesh',
    description: 'Policy recommendations for building a robust national drug surveillance system.',
    image: '/assets/img6.png',
  },
]

// ── Tag colour map ────────────────────────────────────────────────────────────

const tagStyle: Record<string, { bg: string; text: string; border: string }> = {
  'Research Insight': {
    bg: 'rgba(56,189,248,0.1)',
    text: 'rgba(17,39,85,0.8)',
    border: 'rgba(56,189,248,0.25)',
  },
  'Case Snapshot': {
    bg: 'rgba(52,211,153,0.12)',
    text: 'rgba(17,39,85,0.8)',
    border: 'rgba(52,211,153,0.3)',
  },
  'Policy Brief': {
    bg: 'rgba(251,191,36,0.15)',
    text: 'rgba(17,39,85,0.8)',
    border: 'rgba(251,191,36,0.35)',
  },
}

// ── Types ─────────────────────────────────────────────────────────────────────

interface CmsInsightPost {
  id: string
  title: string
  summary: string
  content: string
  image: string
  slug: string
  published: boolean
  createdAt: Date
}

interface InsightsSectionProps {
  /**
   * null  = CMS not initialized → use static fallback
   * []    = CMS initialized but admin cleared all → show empty section
   * [...] = CMS initialized with posts → show DB posts
   */
  cmsPosts?: CmsInsightPost[] | null
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function InsightsSection({ cmsPosts }: InsightsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  // null = not initialized → use static fallback
  // array (even empty) = initialized → use DB data exclusively
  const insightsToRender = cmsPosts === null || cmsPosts === undefined
    ? staticInsights
    : cmsPosts.map((post) => ({
        slug: post.slug,
        category: 'Research Insight' as string,
        title: post.title,
        description: post.summary,
        image: post.image,
      }))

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
      id="insights"
      ref={sectionRef}
      className="relative py-10 md:py-14 lg:py-16"
      style={{ background: '#1E90FF' }}
    >
      {/* Subtle radial accent */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[900px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.18) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* ── Section header ─────────────────────────────────────────────── */}
        <div
          className={`${isVisible ? 'rmcl-reveal' : ''} mb-8 md:mb-10`}
          style={isVisible ? { animationDelay: '0.1s' } : {}}
        >
          <p className="text-xs font-semibold tracking-[0.22em] uppercase mb-3 text-white/85">
            Insights &amp; Evidence
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2
  className="max-w-xl font-bold tracking-tight text-4xl leading-tight
             md:text-[clamp(1.8rem,3.2vw,2.6rem)] md:leading-[1.1]"
>
  <span className="text-[#112755]">Research Insights,</span>
  <br className="md:hidden" aria-hidden />
  <span className="text-white"> Evidence &amp; Case Studies</span>
</h2>
            <p className="text-[15px] leading-relaxed max-w-md md:text-right text-white/75">
  Explore RMCL&apos;s research findings, evaluation lessons, policy insights, case studies,
  and evidence generated through fieldwork, data analysis, and advisory assignments.
</p>
          </div>

          <div
            className="mt-6 h-px"
            style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.4), transparent)' }}
          />
        </div>

        {/* ── Insights grid ────────────────────────────────────────────────── */}
        {insightsToRender.length === 0 ? (
          <div className="text-center py-12 text-white/60 text-sm">
            No insights published yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {insightsToRender.map((item, idx) => {
              const tag = tagStyle[item.category] ?? {
                bg: 'rgba(56,189,248,0.1)',
                text: 'rgba(17,39,85,0.8)',
                border: 'rgba(56,189,248,0.25)',
              }

              return (
                <div
                  key={item.slug}
                  className={`${isVisible ? 'rmcl-reveal' : ''}`}
                  style={isVisible ? { animationDelay: `${0.12 + idx * 0.08}s` } : {}}
                >
                  <Link
                    href={`/insights/${item.slug}`}
                    className="group flex min-h-[168px] w-full overflow-hidden rounded-2xl border border-white/50
                               bg-white/70 shadow-lg shadow-blue-900/10 backdrop-blur-xl
                               transition-all duration-300 ease-out
                               hover:-translate-y-1 hover:bg-white/[0.78] hover:border-[rgba(56,189,248,0.58)]
                               hover:shadow-xl hover:shadow-blue-900/15"
                  >
                  <div className="relative w-[200px] h-[220px] bg-white rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain p-2"
                      sizes="200px"
                      />
                   </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between px-4 py-4 pr-4 md:pr-5">
                      <div className="min-w-0">
                        <span
                          className="inline-block text-[10px] font-semibold tracking-[0.12em]
                                     uppercase px-2.5 py-1 rounded-full border"
                          style={{ background: tag.bg, color: tag.text, borderColor: tag.border }}
                        >
                          {item.category}
                        </span>
                        <h3
                          className="mt-2.5 text-[15px] font-semibold leading-snug text-[#112755]
                                     transition-colors duration-200 line-clamp-2
                                     group-hover:text-[#0d4a8f]"
                        >
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[12px] leading-[1.65] text-[#112755]/70 line-clamp-3">
                          {item.description}
                        </p>
                      </div>
                      <p
                        className="mt-3 text-[10px] font-semibold tracking-[0.14em] uppercase
                                   text-[#112755]/45"
                      >
                        RMCL • Research Insight
                      </p>
                    </div>
                  </Link>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
