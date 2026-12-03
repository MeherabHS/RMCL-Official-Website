'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2, ArrowUpRight } from 'lucide-react'
import type { Insight, InsightCategory } from '@/types'

// ── Related insights ──────────────────────────────────────────────────────────

const related: {
  category: InsightCategory
  title: string
  summary: string
  slug: string
}[] = [
  {
    category: 'Research Insight',
    title: 'HIV Key Population Mapping: Strategic Implications',
    summary:
      'Insights from national mapping studies to improve targeted HIV prevention and service delivery.',
    slug: 'hiv-key-population-mapping-strategic-implications',
  },
  {
    category: 'Case Snapshot',
    title: 'Optimizing Immunization Data Systems (EPI)',
    summary:
      'Improving data accuracy and monitoring frameworks for national immunization programs.',
    slug: 'optimizing-immunization-data-systems',
  },
  {
    category: 'Policy Brief',
    title: 'Strengthening Drug Monitoring Systems in Bangladesh',
    summary:
      'Policy recommendations for building a robust national drug surveillance system.',
    slug: 'strengthening-drug-monitoring-systems',
  },
]

// ── Related RMCL services ─────────────────────────────────────────────────────

const defaultRelatedServices = [
  {
    title: 'Research Consulting Services',
    href: '/services/research',
  },
  {
    title: 'Monitoring & Evaluation Services',
    href: '/services/monitoring-evaluation',
  },
  {
    title: 'Public Health Research & Epidemiology',
    href: '/services/public-health',
  },
]

function getRelatedServices(title: string) {
  switch (title) {
    case 'Data Quality Challenges in National Surveys':
      return [
        {
          title: 'Survey & Data Collection Services',
          href: '/service-lines/survey-data-collection',
        },
        {
          title: 'Research Consulting Services',
          href: '/services/research',
        },
        {
          title: 'Data Analytics & Reporting Services',
          href: '/services/data-analytics-reporting',
        },
      ]

    case 'Agriculture Baseline Study: Lessons Learned':
      return [
        {
          title: 'Baseline, Midline & Endline Assessments',
          href: '/service-lines/baseline-assessments',
        },
        {
          title: 'Survey & Data Collection Services',
          href: '/service-lines/survey-data-collection',
        },
        {
          title: 'Agriculture & Rural Development Consulting',
          href: '/services/agriculture-rural-transformation',
        },
      ]

    case 'Drug Use Trends in Bangladesh: Key Findings':
      return [
        {
          title: 'Public Health Research & Epidemiology',
          href: '/services/public-health',
        },
        {
          title: 'Research Consulting Services',
          href: '/services/research',
        },
        {
          title: 'Survey & Data Collection Services',
          href: '/service-lines/survey-data-collection',
        },
      ]

    case 'HIV Key Population Mapping: Strategic Implications':
      return [
        {
          title: 'Public Health Research & Epidemiology',
          href: '/services/public-health',
        },
        {
          title: 'Research Consulting Services',
          href: '/services/research',
        },
        {
          title: 'Survey & Data Collection Services',
          href: '/service-lines/survey-data-collection',
        },
      ]

    case 'Optimizing Immunization Data Systems (EPI)':
      return [
        {
          title: 'Public Health Research & Epidemiology',
          href: '/services/public-health',
        },
        {
          title: 'Data Analytics & Reporting Services',
          href: '/services/data-analytics-reporting',
        },
        {
          title: 'Monitoring & Evaluation Services',
          href: '/services/monitoring-evaluation',
        },
      ]

    case 'Strengthening Drug Monitoring Systems in Bangladesh':
      return [
        {
          title: 'Policy Development & Strategic Advisory',
          href: '/services/policy-development-strategic-advisory',
        },
        {
          title: 'Public Health Research & Epidemiology',
          href: '/services/public-health',
        },
        {
          title: 'Data Analytics & Reporting Services',
          href: '/services/data-analytics-reporting',
        },
      ]

    default:
      return defaultRelatedServices
  }
}

// ── Tag colours ───────────────────────────────────────────────────────────────

const tagColour: Record<
  InsightCategory,
  { bg: string; text: string }
> = {
  'Research Insight': {
    bg: '#EEF6FD',
    text: '#3A8DCC',
  },
  'Case Snapshot': {
    bg: '#F0FBF7',
    text: '#2A9068',
  },
  'Policy Brief': {
    bg: '#FDF4EE',
    text: '#C0622B',
  },
}

const defaultTag = {
  bg: '#EEF6FD',
  text: '#3A8DCC',
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function InsightDetailPage({
  insight,
}: {
  insight: Insight
}) {
  const relatedServices = getRelatedServices(insight.title)
  const tag = tagColour[insight.category] ?? defaultTag

  return (
    <div className="min-h-screen bg-white">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="bg-[#F8FAFC] border-b border-[#D6E6F5]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 pt-12 pb-14">
          <Link
            href="/#insights"
            className="inline-flex items-center gap-2 text-[13px] text-slate-400
                       hover:text-slate-600 transition-colors duration-150 mb-8 group"
          >
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to Insights
          </Link>

          <span
            className="inline-block text-[11px] font-semibold tracking-[0.14em]
                       uppercase px-3 py-1 rounded-full mb-5"
            style={{
              background: tag.bg,
              color: tag.text,
            }}
          >
            {insight.category}
          </span>

          <h1
            className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight
                       leading-[1.1] max-w-3xl mb-5"
          >
            {insight.title}
          </h1>

          <p className="text-base md:text-lg text-slate-500 leading-relaxed max-w-2xl mb-8">
            {insight.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <span
              className="flex items-center gap-1.5 text-[12px] font-semibold
                         tracking-[0.16em] uppercase text-slate-400"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#5DA9E9]" />
              RMCL Insight
            </span>

            <span className="w-px h-3 bg-slate-200" />

            <span className="text-[12px] text-slate-400">
              Research &amp; Management Consultants Ltd
            </span>
          </div>
        </div>
      </section>

      {/* ── Body ──────────────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12 items-start">
          <article className="space-y-12 max-w-[720px]">
            <ContentSection title="Overview">
              <p className="text-[15.5px] text-slate-600 leading-8">
                {insight.overview}
              </p>
            </ContentSection>

            <ContentSection title="Key Findings">
              <ul className="space-y-3">
                {insight.findings.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-4 p-4 rounded-xl
                               bg-white border border-[#D6E6F5]
                               hover:border-[#AFCDEB]
                               hover:shadow-[0_4px_12px_rgba(93,169,233,0.08)]
                               transition-all duration-200"
                  >
                    <span
                      className="shrink-0 w-7 h-7 rounded-full flex items-center
                                 justify-center mt-[1px]"
                      style={{ background: '#EEF6FD' }}
                    >
                      <CheckCircle2
                        className="h-4 w-4"
                        style={{ color: '#2FA8D8' }}
                      />
                    </span>

                    <span className="text-[14.5px] text-slate-700 leading-7">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </ContentSection>

            <ContentSection title="Implications for Policy & Practice">
              <ol className="space-y-3">
                {insight.implications.map((imp, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 p-4 rounded-xl
                               bg-[#F8FBFF] border border-[#D6E6F5]"
                  >
                    <span
                      className="shrink-0 w-7 h-7 rounded-full flex items-center
                                 justify-center text-[12px] font-semibold mt-[1px]"
                      style={{
                        background: '#EAF6FD',
                        color: '#2FA8D8',
                      }}
                    >
                      {i + 1}
                    </span>

                    <p className="text-[14.5px] text-slate-700 leading-7">
                      {imp}
                    </p>
                  </li>
                ))}
              </ol>
            </ContentSection>

            <ContentSection title="Methodological Note">
              <div
                className="rounded-2xl border border-[#D6E6F5] p-6"
                style={{ background: '#F4F9FF' }}
              >
                <p
                  className="text-[11px] font-semibold tracking-[0.18em] uppercase mb-3"
                  style={{ color: '#5DA9E9' }}
                >
                  Technical Note
                </p>

                <p className="text-[14px] text-slate-600 leading-7">
                  {insight.methodology}
                </p>
              </div>
            </ContentSection>
          </article>

          {/* ── Sidebar ───────────────────────────────────────────────────── */}
          <aside>
            <div className="sticky top-28 space-y-5">
              <div
                className="rounded-2xl border border-[#D6E6F5] bg-white p-6
                           shadow-[0_4px_16px_rgba(93,169,233,0.08)]"
              >
                <p
                  className="text-xs font-semibold tracking-[0.18em] uppercase
                             text-[#5DA9E9] mb-3"
                >
                  Work with RMCL
                </p>

                <h3 className="text-[15px] font-semibold text-slate-900 mb-3 leading-snug">
                  Need support on similar research or evaluation work?
                </h3>

                <p className="text-[13px] text-slate-500 leading-[1.7] mb-5">
                  RMCL provides research design, monitoring and evaluation,
                  and evidence synthesis for governments, donors, and
                  development organisations.
                </p>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 w-full justify-center
                             px-5 py-3 rounded-xl text-[13px] font-semibold text-white
                             bg-[#0B1F3A] hover:bg-[#1a3361]
                             transition-colors duration-200"
                >
                  Contact RMCL
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-xl border border-[#D6E6F5] bg-[#F8FAFC] p-5">
                <p
                  className="text-[11px] font-semibold tracking-[0.18em] uppercase
                             text-[#5DA9E9] mb-4"
                >
                  Related RMCL Services
                </p>

                <div className="space-y-3">
                  {relatedServices.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className="flex items-center justify-between gap-3
                                 text-[13px] font-medium text-slate-700
                                 hover:text-[#3A8DCC]
                                 transition-colors duration-150"
                    >
                      <span>{service.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#D6E6F5] bg-[#F8FAFC] p-5">
                <p className="text-[12px] text-slate-500 leading-[1.75]">
                  RMCL is a research and management consultancy headquartered
                  in Dhaka, Bangladesh with operations in East Africa. Est.
                  2018.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ── Related Insights ──────────────────────────────────────────────── */}
      <section className="border-t border-[#D6E6F5] bg-[#F8FAFC] py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-8">
            Related Insights
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => {
              const rt = tagColour[item.category] ?? defaultTag

              return (
                <Link
                  key={item.slug}
                  href={`/insights/${item.slug}`}
                  className="group block rounded-2xl border border-[#D6E6F5]
                             bg-white p-6 transition-all duration-300
                             hover:shadow-[0_10px_30px_rgba(93,169,233,0.12)]
                             hover:-translate-y-[2px]
                             hover:border-[#AFCDEB]"
                >
                  <span
                    className="inline-block text-[11px] font-semibold tracking-[0.12em]
                               uppercase px-2.5 py-1 rounded-full mb-4"
                    style={{
                      background: rt.bg,
                      color: rt.text,
                    }}
                  >
                    {item.category}
                  </span>

                  <h3
                    className="text-[15px] font-semibold text-slate-900 leading-snug mb-2
                               group-hover:text-[#3A8DCC]
                               transition-colors duration-200"
                  >
                    {item.title}
                  </h3>

                  <p className="text-[13px] text-slate-500 leading-[1.65]">
                    {item.summary}
                  </p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

// ── Section wrapper ───────────────────────────────────────────────────────────

function ContentSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <span
          className="h-5 w-1 rounded-full bg-[#35B7E8] shrink-0"
          aria-hidden
        />

        <h2 className="text-lg font-semibold text-slate-900 whitespace-nowrap">
          {title}
        </h2>

        <div className="flex-1 h-px bg-[#D6E6F5]" />
      </div>

      {children}
    </section>
  )
}