import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  MapPin,
  Briefcase,
  Building2,
} from 'lucide-react'
import type { CaseStudy } from '@/lib/case-studies-data'

export function CaseStudyDetailPage({
  study,
}: {
  study: CaseStudy
}) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#F8FAFC] border-b border-[#D6E6F5]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 pt-12 pb-14">
          <Link
            href="/#insights"
            className="inline-flex items-center gap-2 text-[13px] text-slate-400
                       hover:text-slate-600 transition-colors duration-150 mb-8 group"
          >
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to RMCL
          </Link>

          <span
            className="inline-block text-[11px] font-semibold tracking-[0.14em]
                       uppercase px-3 py-1 rounded-full mb-5
                       bg-[#EEF6FD] text-[#3A8DCC]"
          >
            RMCL Case Study
          </span>

          <h1
            className="text-3xl md:text-4xl font-bold text-slate-900
                       tracking-tight leading-[1.15] max-w-4xl mb-5"
          >
            {study.title}
          </h1>

          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl mb-8">
            {study.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-4xl">
            <MetaItem
              icon={<Briefcase className="h-4 w-4" />}
              label="Assignment Type"
              value={study.assignmentType}
            />

            <MetaItem
              icon={<FileText className="h-4 w-4" />}
              label="Sector"
              value={study.sector}
            />

            <MetaItem
              icon={<MapPin className="h-4 w-4" />}
              label="Geography"
              value={study.geography}
            />

            <MetaItem
              icon={<Building2 className="h-4 w-4" />}
              label="Client Type"
              value={study.clientType}
            />
          </div>
        </div>
      </section>

      {/* Main */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12 items-start">
          <div className="space-y-12">
            <ListSection
              title="Assignment Challenge"
              items={study.challenge}
            />

            <ListSection
              title="RMCL Role"
              items={study.rmclRole}
            />

            <ListSection
              title="Methodology & Research Approach"
              items={study.methodology}
            />

            <ListSection
              title="Key Activities"
              items={study.keyActivities}
            />

            <ListSection
              title="Outputs & Deliverables"
              items={study.outputs}
            />

            <ListSection
              title="Value Delivered"
              items={study.valueDelivered}
            />
          </div>

          {/* Sidebar */}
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
                  Related RMCL Services
                </p>

                <div className="space-y-3">
                  {study.relatedServices.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className="group flex items-start justify-between gap-3
                                 text-[13px] font-medium text-slate-700
                                 hover:text-[#3A8DCC]
                                 transition-colors duration-150"
                    >
                      <span>{service.title}</span>

                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 mt-0.5
                                   text-[#5DA9E9]
                                   group-hover:translate-x-0.5
                                   transition-transform"
                      />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#D6E6F5] bg-[#F8FAFC] p-5">
                <p
                  className="text-[11px] font-semibold tracking-[0.18em]
                             uppercase text-[#5DA9E9] mb-2"
                >
                  Work with RMCL
                </p>

                <p className="text-[12px] text-slate-500 leading-[1.75] mb-4">
                  RMCL supports complex research, evaluation, field implementation,
                  data collection, and evidence-generation assignments across Bangladesh.
                </p>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5
                             text-[13px] font-semibold text-[#1E90FF]
                             hover:underline"
                >
                  Discuss an assignment
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* CTA */}
      <section className="border-t border-[#D6E6F5] bg-[#F8FAFC] py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4">
            Need a rigorous research or evaluation partner?
          </h2>

          <p className="text-[15px] text-slate-500 leading-relaxed mb-8 max-w-2xl mx-auto">
            RMCL combines research design, field implementation, quality assurance,
            data management, analysis, and reporting for complex development and
            institutional assignments.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl
                       text-[14px] font-semibold text-white
                       bg-[#0B1F3A] hover:bg-[#1a3361]
                       transition-colors duration-200"
          >
            Contact RMCL
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}

function MetaItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="rounded-xl border border-[#D6E6F5] bg-white p-4">
      <div className="flex items-center gap-2 text-[#5DA9E9] mb-1.5">
        {icon}
        <span className="text-[10px] font-semibold tracking-[0.15em] uppercase">
          {label}
        </span>
      </div>

      <p className="text-[13px] font-medium text-slate-700 leading-relaxed">
        {value}
      </p>
    </div>
  )
}

function ListSection({
  title,
  items,
}: {
  title: string
  items: readonly string[]
}) {
  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <span
          className="h-5 w-1 rounded-full bg-[#35B7E8] shrink-0"
          aria-hidden
        />

        <h2 className="text-lg font-semibold text-slate-900">
          {title}
        </h2>

        <div className="flex-1 h-px bg-[#D6E6F5]" />
      </div>

      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 p-4 rounded-xl
                       border border-[#D6E6F5] bg-[#F8FBFF]"
          >
            <CheckCircle2
              className="h-[18px] w-[18px] shrink-0 mt-[2px]"
              style={{ color: '#5DA9E9' }}
            />

            <span className="text-[14.5px] text-slate-700 leading-relaxed">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
