import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { homepageServices } from '@/lib/homepage-services-data'
import { resolveServiceLucideIcon } from '@/lib/service-lucide-icons'
import { HOMEPAGE_STATS } from '@/lib/stats-data'
import { getAllCaseStudies } from '@/lib/case-studies-data'
import PartnerMarquee from './partner-marquee'
import { competencies, isPlaceholderImage, sectors, serviceHref } from './content'

/* ── Hero ─────────────────────────────────────────────────────────────────── */

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      {/* The live hero's dot grid and soft sky glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(17,39,85,0.07) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-60 -top-60 h-[760px] w-[760px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.14) 0%, transparent 65%)' }}
      />

      <div className="r2-wrap relative grid items-center gap-12 pb-12 pt-32 sm:pt-36 lg:min-h-[calc(100svh-170px)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pb-8 lg:pt-28">
        <div>
          <p className="r2-enter mb-6 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3.5 py-1.5 text-[13px] font-semibold text-[#0B2350]" style={{ animationDelay: '60ms' }}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#1E90FF]" aria-hidden />
            Dhaka &amp; Nairobi · since 2018
          </p>

          <h1
            id="hero-title"
            className="r2-enter text-[clamp(2.4rem,4.4vw,3.9rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#0D1B2A]"
            style={{ animationDelay: '140ms' }}
          >
            Research &amp; management consulting <span className="r2-grad">in Bangladesh</span>
          </h1>

          <p className="r2-enter mt-6 max-w-[34rem] text-[18px] leading-[1.7] text-[#475569]" style={{ animationDelay: '240ms' }}>
            Research, monitoring and evaluation, public health, data analytics and policy advice for governments, NGOs,
            development partners and private-sector organisations in Bangladesh and East Africa.
          </p>

          <div className="r2-enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '340ms' }}>
            <Link href="/contact" className="r2-btn r2-btn-primary">
              Request a consultation <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="#services" className="r2-btn r2-btn-secondary">
              Explore our services
            </Link>
          </div>

          <dl className="r2-enter mt-10 grid grid-cols-2 gap-y-6 border-t border-[#E2E8F0] pt-7 sm:grid-cols-4" style={{ animationDelay: '440ms' }}>
            {HOMEPAGE_STATS.map((s, i) => (
              <div key={s.label} className={`flex flex-col-reverse gap-1 ${i % 2 ? 'pl-6 sm:pl-6' : ''} ${i > 0 ? 'sm:border-l sm:border-[#E2E8F0] sm:pl-6' : ''}`}>
                <dt className="text-[13px] font-medium leading-snug text-[#64748B]">{s.label}</dt>
                <dd className="text-[2.25rem] font-bold leading-none tracking-[-0.02em] text-[#0B2350] tabular-nums">
                  {s.value}
                  <span className="text-[#1E90FF]">{s.suffix}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="r2-enter-photo relative" style={{ animationDelay: '120ms' }}>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] shadow-[0_30px_80px_-20px_rgba(11,35,80,0.35)] sm:aspect-[5/4] lg:aspect-auto lg:h-[min(60svh,560px)]">
            <Image
              src="/assets/hero-bg-v2.jpeg"
              alt="RMCL's Dhaka office: the values wall reading trust, integrity, excellence, accountability, collaboration, innovation and sustainability"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover object-[center_35%]"
            />
          </div>
          {/* The logo's three sky rules, as on the brand mark */}
          <div aria-hidden className="absolute -bottom-5 left-8 right-8 hidden gap-[5px] lg:grid">
            <span className="h-[3px] rounded-full bg-[#38BDF8]" />
            <span className="h-[3px] rounded-full bg-[#38BDF8]/70" />
            <span className="h-[3px] rounded-full bg-[#38BDF8]/40" />
          </div>
        </div>
      </div>

      {/* Clients */}
      <div className="r2-wrap relative pb-10 pt-4">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-10">
          <p className="shrink-0 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0B2350] md:w-40">
            Trusted by global partners
          </p>
          <div className="min-w-0 flex-1 pr-12">
            <PartnerMarquee />
          </div>
        </div>
      </div>

      {/* The live site's white-to-blue ramp into the services section */}
      <div aria-hidden className="h-24 bg-gradient-to-b from-white to-[#1E90FF]" />
    </section>
  )
}

/* ── Services ─────────────────────────────────────────────────────────────── */

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24 bg-[#1E90FF] pb-24 pt-14 lg:pb-28">
      <div className="r2-wrap">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <h2 id="services-title" className="text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-white">
            Specialised consulting <span className="text-[#0B2350]">across critical sectors</span>
          </h2>
          <div className="lg:pb-1.5">
            <p className="text-[17px] leading-[1.7] text-[#0B2350]">
              From applied research to monitoring, analytics and digital systems: rigorous methods with practical delivery
              support across the whole project cycle.
            </p>
            <Link href="/team" className="r2-link mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-white">
              Meet our 40+ researchers and consultants <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {homepageServices.map((s) => {
            const Icon = resolveServiceLucideIcon(s.icon)
            return (
              <li key={s.id}>
                <Link
                  href={serviceHref[s.id] ?? '/#services'}
                  className="r2-card group flex h-full flex-col rounded-2xl bg-white p-6 shadow-[0_10px_30px_-12px_rgba(11,35,80,0.35)] hover:shadow-[0_22px_44px_-14px_rgba(11,35,80,0.45)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F4FF] text-[#1E90FF]">
                    <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
                  </span>
                  <h3 className="mt-5 text-[18px] font-bold leading-snug tracking-[-0.01em] text-[#0B2350]">{s.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-[1.6] text-[#475569]">{s.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1570D9]">
                    View service <ArrowRight className="r2-arrow h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ── Sectors ──────────────────────────────────────────────────────────────── */

export function Sectors() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 bg-[#1E90FF] pb-24 lg:pb-28">
      <div className="r2-wrap border-t border-white/25 pt-20">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <h2 id="about-title" className="text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-white">
            Rigorous research and evaluation. <span className="text-[#0B2350]">Measurable impact.</span>
          </h2>
          <p className="text-[17px] leading-[1.7] text-[#0B2350] lg:pb-1.5">
            56+ research, evaluation and consulting assignments across public health, agriculture, social protection,
            livelihoods, education, climate, digital transformation and policy.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,340px)_1fr]">
          {/* Who we are */}
          <div className="relative min-h-[460px] overflow-hidden rounded-2xl bg-[#0B2350]">
            <Image
              src="/assets/about-use2.png"
              alt="RMCL office wall reading: Together we deliver results where data drives decisions"
              fill
              sizes="(max-width: 1024px) 100vw, 340px"
              className="object-cover object-top"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#061529] from-35% via-[#061529]/90 via-60% to-[#061529]/20" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">Est. 2018</p>
              <p className="mt-2 text-[22px] font-bold leading-tight text-white">Evidence for policy, programmes and investment</p>
              <ul className="mt-5 grid gap-2.5">
                {competencies.map((c) => (
                  <li key={c} className="flex items-center gap-2.5 text-[15px] text-white/90">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* The six sectors */}
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {sectors.map((s) => (
              <li key={s.href + s.title}>
                <Link
                  href={s.href}
                  className="r2-card group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_-12px_rgba(11,35,80,0.35)] hover:shadow-[0_22px_44px_-14px_rgba(11,35,80,0.45)]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={s.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 40vw, 280px" className="r2-zoom object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[17px] font-bold leading-snug text-[#0B2350]">{s.title}</h3>
                    <p className="mt-2 flex-1 text-[14.5px] leading-[1.6] text-[#475569]">{s.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1570D9]">
                      Explore the sector <ArrowRight className="r2-arrow h-4 w-4" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ── Case studies ─────────────────────────────────────────────────────────── */

export function CaseStudies() {
  const studies = getAllCaseStudies().slice(0, 3)
  return (
    <section aria-labelledby="work-title" className="bg-[#0B2350] py-24 lg:py-28">
      <div className="r2-wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="work-title" className="max-w-[40rem] text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-white">
            Selected assignments <span className="text-[#38BDF8]">from the field</span>
          </h2>
          <Link href="/case-studies" className="r2-link inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold text-white">
            All case studies <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {studies.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/case-studies/${c.slug}`}
                className="r2-card group flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.04] p-7 hover:border-[#38BDF8]/50 hover:bg-white/[0.07]"
              >
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#38BDF8]">{c.sector.split(',')[0]}</p>
                <h3 className="mt-4 text-[21px] font-bold leading-snug tracking-[-0.01em] text-white">{c.shortTitle}</h3>
                <p className="mt-3 line-clamp-4 flex-1 text-[15px] leading-[1.65] text-white/75">{c.summary}</p>
                <dl className="mt-7 grid gap-2 border-t border-white/12 pt-5 text-[14px]">
                  <div className="flex gap-2">
                    <dt className="sr-only">Assignment type</dt>
                    <dd className="text-white/90">{c.assignmentType}</dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <dt className="sr-only">Where</dt>
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden />
                    <dd className="text-white/70">{c.geography}</dd>
                  </div>
                </dl>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-white">
                  Read the case study <ArrowUpRight className="r2-arrow h-4 w-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ── Insights ─────────────────────────────────────────────────────────────── */

export type InsightCard = { slug: string; category: string; title: string; summary: string; image?: string | null }

export function Insights({ items }: { items: InsightCard[] }) {
  return (
    <section id="insights" aria-labelledby="insights-title" className="scroll-mt-24 bg-white py-24 lg:py-28">
      <div className="r2-wrap">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <h2 id="insights-title" className="text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#0B2350]">
            Research insights <span className="text-[#1E90FF]">and evidence</span>
          </h2>
          <p className="text-[17px] leading-[1.7] text-[#475569] lg:pb-1.5">
            Findings, evaluation lessons and policy notes drawn from RMCL&apos;s fieldwork, data analysis and advisory
            assignments.
          </p>
        </div>

        {items.length === 0 ? (
          <p className="mt-12 text-[#64748B]">No insights published yet.</p>
        ) : (
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.slice(0, 6).map((it) => {
              const photo = !isPlaceholderImage(it.image)
              return (
                <li key={it.slug}>
                  <Link
                    href={`/insights/${it.slug}`}
                    className="r2-card group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white hover:border-[#1E90FF]/40 hover:shadow-[0_22px_44px_-18px_rgba(11,35,80,0.25)]"
                  >
                    {photo ? (
                      <div className="relative aspect-[16/9] overflow-hidden bg-[#F1F5F9]">
                        <Image src={it.image!} alt="" fill sizes="(max-width: 768px) 100vw, 400px" className="r2-zoom object-cover" />
                      </div>
                    ) : (
                      <div aria-hidden className="h-1.5 bg-gradient-to-r from-[#38BDF8] to-[#1E90FF]" />
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <span className="self-start rounded-full bg-[#E8F4FF] px-2.5 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0B2350]">
                        {it.category}
                      </span>
                      <h3 className="mt-4 text-[19px] font-bold leading-snug tracking-[-0.01em] text-[#0B2350] group-hover:text-[#1570D9]">
                        {it.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 flex-1 text-[15px] leading-[1.6] text-[#475569]">{it.summary}</p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1570D9]">
                        Read the insight <ArrowRight className="r2-arrow h-4 w-4" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}

/* ── Closing call to action ───────────────────────────────────────────────── */

export function Closing() {
  return (
    <section aria-labelledby="cta-title" className="bg-white pb-24 lg:pb-28">
      <div className="r2-wrap">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#38BDF8] to-[#1E90FF] px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.18) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <h2 id="cta-title" className="text-[clamp(2rem,3.8vw,3.2rem)] font-extrabold leading-[1.05] tracking-[-0.025em] text-white">
                Planning a study, evaluation or survey?
              </h2>
              <p className="mt-4 max-w-[36rem] text-[18px] leading-[1.65] text-[#0B2350]">
                Tell us what the assignment has to answer and when. Our teams in Dhaka and Nairobi will come back with an
                approach.
              </p>
              <Link href="/contact" className="r2-btn r2-btn-white mt-8">
                Request a consultation <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ul className="grid gap-3 text-[16px]">
              <li>
                <a href="mailto:info@rm-consultants.asia" className="flex min-h-12 items-center gap-3 rounded-xl bg-white/15 px-4 font-medium text-white transition-colors hover:bg-white/25">
                  <Mail className="h-5 w-5 shrink-0" aria-hidden /> info@rm-consultants.asia
                </a>
              </li>
              <li>
                <a href="tel:+8801842991971" className="flex min-h-12 items-center gap-3 rounded-xl bg-white/15 px-4 font-medium text-white transition-colors hover:bg-white/25">
                  <Phone className="h-5 w-5 shrink-0" aria-hidden /> +880 1842 991971
                </a>
              </li>
              <li className="flex min-h-12 items-center gap-3 rounded-xl bg-white/15 px-4 font-medium text-white">
                <MapPin className="h-5 w-5 shrink-0" aria-hidden /> Kazipara, Dhaka · Golf Course, Nairobi
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
