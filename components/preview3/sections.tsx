import Image from 'next/image'
import Link from './r3-link'
import { ArrowUpRight } from 'lucide-react'
import { r3CaseStudies } from '@/components/preview3/pages/case-studies/shared'
import { RmclGlobe } from './globe'

/* ── Work: case studies as editorial rows on navy ─────────────────────────── */

export function Work() {
  const studies = r3CaseStudies()
  return (
    <section id="work" aria-labelledby="r3-work-title" className="relative scroll-mt-20 overflow-clip bg-[#071A3D] py-12 text-white md:py-16">
      {/* RMCL globe in brand blue on navy, right side behind the list */}
      <RmclGlobe tone="dark" className="absolute -right-[22%] top-[6%] h-[88%] max-h-[820px] w-auto opacity-[0.16] sm:-right-[10%] lg:-right-[2%] lg:opacity-[0.22]" />
      <div className="r3-wrap relative">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h2 id="r3-work-title" className="display text-[clamp(2.2rem,4.6vw,4.4rem)] font-bold">
              Assignments <span className="serif font-normal text-[#7FD3FF]">in the field</span>
            </h2>
          </div>
          <Link href="/case-studies" className="r3-link inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold">
            All case studies <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <ol className="mt-16 border-t border-white/25 md:mt-12">
          {studies.map((c, i) => (
            <li key={c.slug} className="border-b border-white/15">
              <Link
                href={`/case-studies/${c.slug}`}
                className="r3-case grid gap-5 py-6 md:grid-cols-[4rem_1.4fr_1fr_3.25rem] md:items-center md:gap-8 md:px-3 md:py-7"
              >
                <span className="text-[14px] font-medium tabular-nums text-white/55">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-[#7FD3FF]">{c.sector.split(/,|&/)[0].trim()}</span>
                  <span className="display mt-3 block text-[clamp(1.6rem,2.8vw,2.6rem)] font-semibold !leading-[1.05]">{c.shortTitle}</span>
                </span>
                <span className="grid gap-1 text-[15px] leading-[1.5] text-white/70">
                  <span className="text-white/90">{c.assignmentType}</span>
                  <span>{c.geography}</span>
                </span>
                <span className="r3-case-arrow flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border border-white/30">
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ── Offices: two cities, two photographs ─────────────────────────────────── */

const OFFICES = [
  {
    city: 'Dhaka',
    country: 'Bangladesh',
    role: 'Headquarters',
    area: 'Begum Rokeya Sarani, Kazipara',
    lead: 'Furkan Hossain',
    leadRole: 'Chairman & CEO',
    portrait: '/assets/furkan-hossain.png',
    photo: '/assets/hero-bg-v2.jpeg',
    alt: 'The values wall in the RMCL office in Dhaka',
  },
  {
    city: 'Nairobi',
    country: 'Kenya',
    role: 'East Africa office',
    area: 'Nbaruk Road, Golf Course',
    lead: 'Dr. May H. Maloba',
    leadRole: 'Country Director, RMCL Kenya',
    portrait: '/assets/may-maloba.png',
    photo: '/assets/field/community-dialogue-ke.jpg',
    alt: 'Women seated in a circle at a community dialogue in Kajiado County, Kenya',
  },
]

export function Offices() {
  return (
    <section aria-labelledby="r3-offices-title" className="r3-aurora r3-aurora-alt py-12 md:py-16">
      <div className="r3-wrap">
        <h2 id="r3-offices-title" className="display max-w-[16ch] text-[clamp(2.2rem,4.6vw,4.4rem)] font-bold text-[#071A3D]">
          Rooted in <span className="serif font-normal text-[#1E90FF]">South Asia</span> and East Africa
        </h2>

        <ul className="mt-10 grid gap-6 md:mt-12 md:grid-cols-2">
          {OFFICES.map((o) => (
            <li key={o.city} className="r3-zoom-frame relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[24px] p-7 text-white md:min-h-[500px] md:p-10">
              <Image src={o.photo} alt={o.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-10 object-cover" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071A3D] from-25% via-[#071A3D]/75 to-[#071A3D]/10" />
              <p className="r3-label text-[#7FD3FF]">{o.role}</p>
              <h3 className="display mt-3 text-[clamp(3rem,6vw,5.5rem)] font-bold">{o.city}</h3>
              <dl className="mt-6 grid gap-1 text-[16px] text-white/85">
                <div>
                  <dt className="sr-only">Area</dt>
                  <dd>
                    {o.area}, {o.country}
                  </dd>
                </div>
                </dl>
              <div className="mt-7 flex items-center gap-4 border-t border-white/25 pt-6">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white/15 ring-2 ring-white/30">
                  <Image src={o.portrait} alt="" fill sizes="112px" quality={90} className="object-cover object-top" />
                </span>
                <span>
                  <span className="block text-[17px] font-semibold text-white">{o.lead}</span>
                  <span className="block text-[14px] text-white/70">{o.leadRole}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ── Insights: a reading list ─────────────────────────────────────────────── */

export type R3Insight = { slug: string; category: string; title: string; summary: string }

export function Insights({ items }: { items: R3Insight[] }) {
  // A category label only helps when items differ; the same label on every row is noise
  const mixed = new Set(items.slice(0, 5).map((i) => i.category)).size > 1
  return (
    <section id="insights" aria-labelledby="r3-insights-title" className="r3-aurora scroll-mt-20 py-12 md:py-16">
      <div className="r3-wrap grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="r3-insights-title" className="display text-[clamp(2.2rem,4.6vw,4.4rem)] font-bold text-[#071A3D]">
            What the <span className="serif font-normal text-[#1E90FF]">data</span> told us
          </h2>
          <p className="mt-6 max-w-[24rem] text-[17px] leading-[1.65] text-[#5B6782]">
            Findings, evaluation lessons and policy notes from our fieldwork and analysis.
          </p>
          <Link href="/insights" className="r3-link mt-6 inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold text-[#071A3D]">
            All insights <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        {items.length === 0 ? (
          <p className="text-[#5B6782]">No insights published yet.</p>
        ) : (
          <ul className="border-t border-[#071A3D]">
            {items.slice(0, 5).map((it) => (
              <li key={it.slug} className="border-b border-[#DBE3EF]">
                <Link href={`/insights/${it.slug}`} className="group grid gap-2 py-7 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
                  <span>
                    {mixed && <span className="block text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0B63CE]">{it.category}</span>}
                    <span className="display mt-2 block text-[clamp(1.4rem,2.2vw,2rem)] font-semibold !leading-[1.1] text-[#071A3D] transition-colors group-hover:text-[#0F6FE0]">
                      {it.title}
                    </span>
                    <span className="mt-2 block max-w-[38rem] text-[16px] leading-[1.55] text-[#5B6782]">{it.summary}</span>
                  </span>
                  <span className="r3-case-arrow hidden h-12 w-12 items-center justify-center rounded-full border border-[#071A3D]/20 text-[#071A3D] transition-transform group-hover:-rotate-45 group-hover:bg-[#1E90FF] group-hover:text-white md:flex">
                    <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

/* ── Footer (round 1 publications structure: both offices equal, sectors, the logo's three stripes) ── */

const FOOTER_OFFICES = [
  {
    city: 'Dhaka',
    role: 'Headquarters',
    address: '1286/3 Begum Rokeya Sarani, Level A-05, Kazipara, Dhaka 1216',
    phone: '+880 1842 991971',
  },
  {
    city: 'Nairobi',
    role: 'East Africa regional office',
    address: 'P.O. Box 201-00200, Nbaruk Road, Golf Course, Nairobi',
    phone: null,
  },
]

const FOOTER_SECTORS = [
  ['Public health & epidemiology', '/services/public-health'],
  ['Livelihoods & social protection', '/services/livelihood'],
  ['Agriculture & rural transformation', '/services/agriculture-rural-transformation'],
  ['Climate & environmental health', '/services/environment-climate'],
  ['Digital systems & data intelligence', '/services/digital-transformation-ict-solutions'],
  ['Education, TVET & skills', '/services/education-tvet-skills'],
]

/** The logo's three sky-blue stripes. */
export function Stripes({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`grid gap-[5px] ${className}`}>
      <span className="h-[3px] bg-[#3BB1D9]" />
      <span className="h-[3px] bg-[#3BB1D9]" />
      <span className="h-[3px] bg-[#3BB1D9]" />
    </div>
  )
}

export function SiteFooter() {
  const year = new Date().getFullYear()
  // Phones and tablets: two columns (brand across the top, offices side by side, sectors in a two-column list).
  // Desktop (lg): four columns. Links get 40px rows below lg so they are easy to tap.
  const tap = 'inline-flex min-h-10 items-center lg:min-h-0'
  return (
    <footer className="bg-[#0A1838] text-[#C9D6EC]">
      <div className="r3-wrap pb-8 pt-14 lg:pb-10 lg:pt-16">
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-12">
          <div className="col-span-2 grid content-start gap-4 lg:col-span-1 lg:gap-5">
            {/* Natural proportions (1200×381) at 240px wide, so the wordmark stays legible on navy */}
            <Link href="/" aria-label="Research and Management Consultants Ltd, home" className="block w-fit">
              <Image src="/assets/brand/rmcl-logo-white.png" alt="" width={1200} height={381} sizes="240px" className="h-auto w-[180px] md:w-[240px]" />
            </Link>
            <p className="max-w-[34ch] text-[15px] leading-relaxed">
              Research, evaluation and technical assistance for public programmes in Bangladesh, Kenya and internationally.
            </p>
            {/* One shared address on small screens; desktop repeats it under each office */}
            <a href="mailto:info@rm-consultants.asia" className={`${tap} r3-link w-fit text-[15px] text-white lg:hidden`}>
              info@rm-consultants.asia
            </a>
          </div>
          {FOOTER_OFFICES.map((o) => (
            <div key={o.city} className="grid min-w-0 content-start gap-1.5 text-[14px] sm:text-[15px] lg:gap-2">
              <h2 className="display text-[1.15rem] font-semibold text-white sm:text-[1.25rem]">
                {o.city} <span className="block text-[0.8em] font-medium text-[#8A98B2] sm:inline sm:text-[1em]">· {o.role}</span>
              </h2>
              <p className="max-w-[30ch] leading-relaxed">{o.address}</p>
              {o.phone && (
                <a href={`tel:${o.phone.replace(/\s/g, '')}`} className={`${tap} r3-link w-fit tabular-nums hover:text-white`}>
                  {o.phone}
                </a>
              )}
              <a href="mailto:info@rm-consultants.asia" className="r3-link hidden w-fit hover:text-white lg:inline">
                info@rm-consultants.asia
              </a>
            </div>
          ))}
          <div className="col-span-2 grid content-start gap-2 text-[15px] lg:col-span-1">
            <h2 className="display text-[1.25rem] font-semibold text-white">Sectors</h2>
            <ul className="grid grid-cols-2 gap-x-5 sm:gap-x-8 lg:grid-cols-1 lg:gap-1.5">
              {FOOTER_SECTORS.map(([name, href]) => (
                <li key={href}>
                  <Link href={href} className={`${tap} r3-link py-1 leading-snug hover:text-white lg:py-0`}>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Stripes className="mt-12 opacity-70 lg:mt-14" />
        <div className="mt-6 grid gap-3 text-[13px] text-[#8A98B2] lg:flex lg:flex-wrap lg:items-center lg:justify-between lg:gap-4">
          <p>© {year} Research and Management Consultants Ltd</p>
          <div className="grid grid-cols-2 gap-x-5 sm:flex sm:flex-wrap sm:gap-x-6 lg:gap-y-2">
            <Link href="/privacy" className={`${tap} hover:text-white`}>Privacy</Link>
            <Link href="/terms" className={`${tap} hover:text-white`}>Terms</Link>
            <a href="https://bd.linkedin.com/company/rm-consultants-asia" className={`${tap} hover:text-white`}>LinkedIn</a>
            <a href="https://www.facebook.com/RM.Consultants.Ltd/" className={`${tap} hover:text-white`}>Facebook</a>
            <Link href="/credits" className={`${tap} hover:text-white`}>Photo credits</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
