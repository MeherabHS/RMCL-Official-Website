import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { parseContent, renderBlocks } from '@/lib/insight-content'

interface CmsInsightPost {
  id: string
  title: string
  summary: string
  content: string
  image: string
  slug: string
  published: boolean
  createdAt: Date | string
}

interface CmsInsightDetailPageProps {
  post: CmsInsightPost
}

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
    title: 'Data Analytics & Reporting Services',
    href: '/services/data-analytics-reporting',
  },
]

function getRelatedServices(post: CmsInsightPost) {
  const searchableText =
    `${post.title} ${post.summary} ${post.slug}`.toLowerCase()

  if (
    searchableText.includes('survey') ||
    searchableText.includes('data collection') ||
    searchableText.includes('field data') ||
    searchableText.includes('enumerator') ||
    searchableText.includes('questionnaire')
  ) {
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
  }

  if (
    searchableText.includes('baseline') ||
    searchableText.includes('midline') ||
    searchableText.includes('endline')
  ) {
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
        title: 'Monitoring & Evaluation Services',
        href: '/services/monitoring-evaluation',
      },
    ]
  }

  if (
    searchableText.includes('feasibility') ||
    searchableText.includes('market assessment') ||
    searchableText.includes('market research') ||
    searchableText.includes('demand assessment') ||
    searchableText.includes('viability')
  ) {
    return [
      {
        title: 'Feasibility Studies & Market Assessments',
        href: '/service-lines/feasibility-market-assessments',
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
  }

  if (
    searchableText.includes('hiv') ||
    searchableText.includes('health') ||
    searchableText.includes('epidemiology') ||
    searchableText.includes('immunization') ||
    searchableText.includes('immunisation') ||
    searchableText.includes('disease') ||
    searchableText.includes('drug use')
  ) {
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
  }

  if (
    searchableText.includes('monitoring') ||
    searchableText.includes('evaluation') ||
    searchableText.includes('meal') ||
    searchableText.includes('mel ') ||
    searchableText.includes('impact assessment')
  ) {
    return [
      {
        title: 'Monitoring & Evaluation Services',
        href: '/services/monitoring-evaluation',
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
  }

  if (
    searchableText.includes('policy') ||
    searchableText.includes('strategy') ||
    searchableText.includes('strategic') ||
    searchableText.includes('governance') ||
    searchableText.includes('regulatory')
  ) {
    return [
      {
        title: 'Policy Development & Strategic Advisory',
        href: '/services/policy-development-strategic-advisory',
      },
      {
        title: 'Research Consulting Services',
        href: '/services/research',
      },
      {
        title: 'Monitoring & Evaluation Services',
        href: '/services/monitoring-evaluation',
      },
    ]
  }

  if (
    searchableText.includes('agriculture') ||
    searchableText.includes('farmer') ||
    searchableText.includes('rural') ||
    searchableText.includes('livelihood')
  ) {
    return [
      {
        title: 'Agriculture & Rural Development Consulting',
        href: '/services/agriculture-rural-transformation',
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
  }

  if (
    searchableText.includes('data') ||
    searchableText.includes('analytics') ||
    searchableText.includes('dashboard') ||
    searchableText.includes('gis') ||
    searchableText.includes('statistical')
  ) {
    return [
      {
        title: 'Data Analytics & Reporting Services',
        href: '/services/data-analytics-reporting',
      },
      {
        title: 'Research Consulting Services',
        href: '/services/research',
      },
      {
        title: 'Monitoring & Evaluation Services',
        href: '/services/monitoring-evaluation',
      },
    ]
  }

  return defaultRelatedServices
}

// ── Component ─────────────────────────────────────────────────────────────────

export function CmsInsightDetailPage({
  post,
}: CmsInsightDetailPageProps) {
  const blocks = parseContent(post.content)

  // Context-sensitive internal links based on the CMS Insight topic.
  const relatedServices = getRelatedServices(post)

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
                       uppercase px-3 py-1 rounded-full mb-5
                       bg-[#EEF6FD] text-[#3A8DCC]"
          >
            Insight
          </span>

          <h1
            className="text-3xl md:text-4xl font-bold text-slate-900
                       tracking-tight leading-[1.1] max-w-3xl mb-5"
          >
            {post.title}
          </h1>

          <p className="text-base md:text-lg text-slate-500 leading-relaxed max-w-2xl mb-8">
            {post.summary}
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
          <article className="max-w-[720px]">
            {post.image && (
              <div
                className="relative w-full h-auto min-h-[18rem] md:min-h-[22rem]
                           rounded-2xl overflow-hidden mb-10 bg-slate-50
                           border border-[#D6E6F5]"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  width={1200}
                  height={700}
                  className="w-full h-auto object-contain"
                  sizes="(max-width: 768px) 100vw, 720px"
                  preload
                />
              </div>
            )}

            <div className="space-y-0">
              {renderBlocks(blocks)}
            </div>

            <div className="mt-12 pt-8 border-t border-[#D6E6F5]">
              <p className="text-sm text-slate-400">
                Published by RMCL — Research &amp; Management Consultants Ltd.
              </p>
            </div>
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

              {/* Related RMCL Services */}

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
                      <span>
                        {service.title}
                      </span>

                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* About RMCL */}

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
    </div>
  )
}