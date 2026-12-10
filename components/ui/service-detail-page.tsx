import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Service } from '@/types'
import { resolveServiceLucideIcon } from '@/lib/service-lucide-icons'
import { Activity, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'

export function ServiceDetailPage({ service }: { service: Service }) {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-[#F8FAFC] border-b border-[#D6E6F5]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 pt-12 pb-14">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-[13px] text-slate-400
                       hover:text-slate-600 transition-colors duration-150 mb-8 group"
          >
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to Services
          </Link>
          <span
            className="inline-block text-[11px] font-semibold tracking-[0.14em]
                       uppercase px-3 py-1 rounded-full mb-5 bg-[#EEF6FD] text-[#3A8DCC]"
          >
            Practice Area
          </span>
          <h1
            className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight
                       leading-[1.1] max-w-3xl mb-5"
          >
            {service.title}
          </h1>
          <p className="text-base md:text-lg text-slate-500 leading-relaxed max-w-2xl mb-8">
            {service.description}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span
              className="flex items-center gap-1.5 text-[12px] font-semibold
                         tracking-[0.16em] uppercase text-slate-400"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#5DA9E9]" />
              RMCL Practice Area
            </span>
            <span className="w-px h-3 bg-slate-200" />
            <span className="text-[12px] text-slate-400">
              Research &amp; Management Consultants Ltd
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12 items-start">
          <div className="space-y-12">
            <Section title="Overview">
              <p className="text-[15.5px] text-slate-600 leading-8">{service.overview}</p>
            </Section>

            <Section title="Core Services">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.coreServices.map(({ icon: iconName, label }) => {
                  const Icon = resolveServiceLucideIcon(iconName)
                  return (
                    <div
                      key={label}
                      className="flex items-center gap-3.5 p-4 rounded-xl
                                 border border-[#D6E6F5] bg-white
                                 hover:border-[#AFCDEB]
                                 hover:shadow-[0_4px_12px_rgba(93,169,233,0.08)]
                                 transition-all duration-200"
                    >
                      <span
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: '#EEF6FD' }}
                      >
                        <Icon className="h-4 w-4" style={{ color: '#3A8DCC' }} />
                      </span>
                      <span className="text-[14px] font-medium text-slate-800">{label}</span>
                    </div>
                  )
                })}
              </div>
            </Section>

            <Section title="Key Project Types">
              <ul className="space-y-3">
                {service.projectTypes.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-3 p-4 rounded-xl
                               border border-[#D6E6F5] bg-[#F8FBFF]"
                  >
                    <CheckCircle2
                      className="h-[18px] w-[18px] shrink-0 mt-[2px]"
                      style={{ color: '#5DA9E9' }}
                    />
                    <span className="text-[14.5px] text-slate-700 leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </Section>

            {service.relatedWork && service.relatedWork.length > 0 && (
              <Section title="Selected Assignments">
                <ul className="space-y-3">
                  {service.relatedWork.map((w) => (
                    <li key={w.href} className="p-4 rounded-xl border border-[#D6E6F5] bg-white">
                      <Link
                        href={w.href}
                        className="text-[14.5px] font-medium text-slate-800 hover:text-[#3A8DCC]
                                   transition-colors duration-150 inline-flex items-center gap-1.5"
                      >
                        {w.title}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <p className="text-[13.5px] text-slate-500 leading-relaxed mt-1">{w.description}</p>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            <Section title="Why RMCL">
              <ol className="space-y-3">
                {service.valueProps.map((vp, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 p-4 rounded-xl
                               border border-[#D6E6F5] bg-[#F8FBFF]"
                  >
                    <span
                      className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center
                                 text-[12px] font-semibold mt-[1px]"
                      style={{ background: '#EAF6FD', color: '#2FA8D8' }}
                    >
                      {i + 1}
                    </span>
                    <p className="text-[14.5px] text-slate-700 leading-7">{vp}</p>
                  </li>
                ))}
              </ol>
            </Section>
          </div>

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
                  Start a Conversation
                </p>
                <h3 className="text-[15px] font-semibold text-slate-900 mb-3 leading-snug">
                  {service.sidebar.ctaTitle}
                </h3>
                <p className="text-[13px] text-slate-500 leading-[1.7] mb-5">
                  {service.sidebar.ctaIntro}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 w-full justify-center
                             px-5 py-3 rounded-xl text-[13px] font-semibold text-white
                             bg-[#0B1F3A] hover:bg-[#1a3361]
                             transition-colors duration-200"
                >
                  Contact RMCL
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-xl border border-[#D6E6F5] bg-[#F8FAFC] p-5">
                <p
                  className="text-[11px] font-semibold tracking-[0.16em] uppercase
                            text-[#5DA9E9] mb-2"
                >
                  Related Insight
                </p>
                <Link
                  href={service.sidebar.relatedInsight.href}
                  className="text-[13px] font-medium text-slate-800 hover:text-[#3A8DCC]
                             transition-colors duration-150 leading-snug block"
                >
                  {service.sidebar.relatedInsight.title}
                </Link>
                <p className="text-[12px] text-slate-400 mt-1.5 leading-relaxed">
                  {service.sidebar.relatedInsight.description}
                </p>
              </div>

              <div className="rounded-xl border border-[#D6E6F5] bg-[#F8FAFC] p-5">
                <p className="text-[12px] text-slate-500 leading-[1.75]">
                  {service.sidebar.aboutNote}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="border-t border-[#D6E6F5] bg-[#F8FAFC] py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Activity className="h-6 w-6 text-[#5DA9E9]" />
            <h2 className="text-xl md:text-2xl font-semibold text-slate-900">
              {service.ctaStrip.heading}
            </h2>
          </div>
          <p className="text-[15px] text-slate-500 leading-relaxed mb-8 max-w-xl mx-auto">
            {service.ctaStrip.body}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl
                       text-[14px] font-semibold text-white tracking-wide
                       bg-[#0B1F3A] hover:bg-[#1a3361]
                       shadow-[0_4px_20px_rgba(11,31,58,0.25)]
                       transition-all duration-200 hover:scale-[1.01]"
          >
            Commence Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <span className="h-5 w-1 rounded-full bg-[#35B7E8] shrink-0" />
        <h2 className="text-lg font-semibold text-slate-900 whitespace-nowrap">{title}</h2>
        <div className="flex-1 h-px bg-[#D6E6F5]" />
      </div>
      {children}
    </section>
  )
}
