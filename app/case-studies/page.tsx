import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getAllCaseStudies } from '@/lib/case-studies-data'
import { siteUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Case Studies | RMCL Bangladesh',
  description:
    'Explore RMCL case studies across research, monitoring and evaluation, public health, survey implementation, policy advisory, data systems, and development consulting in Bangladesh.',
  alternates: {
    canonical: `${siteUrl}/case-studies`,
  },
}

export default function CaseStudiesPage() {
  const caseStudies = getAllCaseStudies()

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-[#F8FAFC] border-b border-[#D6E6F5]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 pt-14 pb-14">
          <span
            className="inline-block text-[11px] font-semibold tracking-[0.14em]
                       uppercase px-3 py-1 rounded-full mb-5
                       bg-[#EEF6FD] text-[#3A8DCC]"
          >
            RMCL Case Studies
          </span>

          <h1
            className="text-3xl md:text-4xl font-bold text-slate-900
                       tracking-tight leading-[1.15] max-w-3xl mb-5"
          >
            Research, Evaluation & Consulting Case Studies
          </h1>

          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
            Selected RMCL assignments demonstrating our experience in research,
            evaluation, field implementation, public health, survey operations,
            policy advisory, and evidence generation.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {caseStudies.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="group rounded-2xl border border-[#D6E6F5] bg-white p-6
                         hover:border-[#AFCDEB]
                         hover:shadow-[0_10px_30px_rgba(93,169,233,0.10)]
                         transition-all duration-200"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5DA9E9] mb-3">
                {study.assignmentType}
              </p>

              <h2
                className="text-lg font-semibold text-slate-900 leading-snug mb-3
                           group-hover:text-[#3A8DCC] transition-colors"
              >
                {study.shortTitle}
              </h2>

              <p className="text-[14px] text-slate-500 leading-[1.75] mb-5">
                {study.summary}
              </p>

              <div className="text-[12px] text-slate-400 mb-5">
                {study.geography}
              </div>

              <span
  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg
             text-[13px] font-semibold text-white
             bg-[#0B1F3A] group-hover:bg-[#1E90FF]
             transition-colors duration-200"
>
  View Case Study
  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
