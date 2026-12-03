import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { caseStudies, clientLogos, leadership, insights, offices } from '@/lib/preview-content'
import { Rules } from './brand'

export const wrap = 'mx-auto w-full max-w-[1240px] px-[max(20px,env(safe-area-inset-left))]'

/** Section heading: a real heading and an optional one-line lead. No eyebrow labels. */
export function SectionHead({ id, title, lead, action }: { id: string; title: string; lead?: string; action?: { label: string; href: string } }) {
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
      <div className="grid gap-3">
        <h2 id={id} className="font-rm-display text-rm-3xl font-semibold leading-[1.05] text-rm-navy md:text-rm-4xl">{title}</h2>
        {lead && <p className="max-w-[60ch] text-rm-lg text-rm-mute">{lead}</p>}
      </div>
      {action && (
        <Link href={action.href} className="rm-link inline-flex items-center gap-1.5 font-semibold">
          {action.label} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </div>
  )
}

/** Case studies as report-style rows with a study profile line. */
export function WorkList({ limit }: { limit?: number }) {
  const items = limit ? caseStudies.slice(0, limit) : caseStudies
  return (
    <ol className="grid border-t border-rm-navy">
      {items.map((c) => (
        <li key={c.slug} className="border-b border-rm-line">
          <Link href={`/case-studies/${c.slug}`} className="group grid gap-4 py-8 md:grid-cols-[1.25fr_1fr] md:gap-12">
            <div className="grid content-start gap-3">
              <h3 className="font-rm-display text-rm-2xl font-semibold leading-tight text-rm-navy group-hover:underline group-hover:decoration-rm-sky group-hover:decoration-2 group-hover:underline-offset-[6px]">
                {c.shortTitle}
              </h3>
              <p className="max-w-[60ch] text-rm-base leading-relaxed text-rm-ink">{c.summary}</p>
            </div>
            <dl className="grid content-start gap-x-6 gap-y-3 text-rm-sm sm:grid-cols-2">
              <div><dt className="text-rm-mute">Sector</dt><dd className="font-medium">{c.sector}</dd></div>
              <div><dt className="text-rm-mute">Assignment</dt><dd className="font-medium">{c.assignmentType}</dd></div>
              <div><dt className="text-rm-mute">Where</dt><dd className="font-medium">{c.geography}</dd></div>
              <div><dt className="text-rm-mute">Client</dt><dd className="font-medium">{c.clientType}</dd></div>
            </dl>
          </Link>
        </li>
      ))}
    </ol>
  )
}

/** Logos on a flat grid. Relationship wording kept neutral until RMCL confirms each one. */
export function ClientGrid() {
  return (
    <div className="grid gap-4">
      <ul className="grid grid-cols-3 border-l border-t border-rm-line sm:grid-cols-4 lg:grid-cols-8">
        {clientLogos.map((p) => (
          <li key={p.name} className="flex aspect-[4/3] items-center justify-center border-b border-r border-rm-line bg-white p-4">
            <Image src={p.logo} alt={p.name} width={120} height={80} className="max-h-14 w-auto object-contain" />
          </li>
        ))}
      </ul>
      <p className="text-rm-xs text-rm-mute">Preview note: which of these were direct clients is still to be confirmed by RMCL.</p>
    </div>
  )
}

export function LeadershipGrid({ dark = false }: { dark?: boolean }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
      {leadership.map((p) => (
        <li key={p.name} className="grid content-start gap-3">
          <div className="relative aspect-[4/5] overflow-hidden bg-rm-mist">
            <Image src={p.image} alt={p.name} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover object-top grayscale-[35%] transition-[filter,transform] duration-300 hover:scale-[1.02] hover:grayscale-0" />
          </div>
          <div>
            <p className={`font-rm-display text-rm-lg font-semibold leading-snug ${dark ? 'text-white' : 'text-rm-navy'}`}>{p.name}</p>
            <p className={`text-rm-sm ${dark ? 'text-rm-on-navy' : 'text-rm-mute'}`}>{p.role}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function InsightList({ limit = 3 }: { limit?: number }) {
  return (
    <ul className="grid gap-0 border-t border-rm-navy md:grid-cols-3 md:gap-8 md:border-t-0">
      {insights.slice(0, limit).map((i) => (
        <li key={i.slug} className="border-b border-rm-line md:border-b-0 md:border-t md:border-rm-navy">
          <Link href={`/preview/publications/${i.slug}`} className="group grid gap-3 py-6">
            <span className="text-rm-sm text-rm-mute">{i.category}</span>
            <span className="font-rm-display text-rm-xl font-semibold leading-tight text-rm-navy group-hover:underline group-hover:underline-offset-4">{i.title}</span>
            <span className="text-rm-sm leading-relaxed text-rm-ink">{i.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Closing band: one action, both offices. */
export function ContactBand({ title = 'Planning a study, an evaluation or a policy review?' }: { title?: string }) {
  return (
    <section aria-labelledby="contact-title" className="bg-rm-navy text-white">
      <div className={`${wrap} grid gap-12 py-20 lg:grid-cols-[1.2fr_1fr]`}>
        <div className="grid content-start gap-6">
          <h2 id="contact-title" className="max-w-[18ch] font-rm-display text-rm-4xl font-semibold leading-[1.02] md:text-rm-5xl">{title}</h2>
          <p className="max-w-[48ch] text-rm-lg text-rm-on-navy">Tell us about the programme and timeline. Our team responds within two business days.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-[4px] bg-rm-sky px-5 font-semibold text-rm-deep transition-colors hover:bg-white">
              Start a conversation <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-rm-navy-line px-5 font-semibold text-white hover:border-white">
              Request capability statement <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
        <div className="grid content-start gap-8 sm:grid-cols-2">
          {offices.map((o) => (
            <div key={o.id} className="grid content-start gap-2 border-t border-rm-navy-line pt-5">
              <p className="font-rm-display text-rm-xl font-semibold">{o.city}</p>
              <p className="text-rm-sm leading-relaxed text-rm-on-navy">{o.address}</p>
              {o.phone && <p className="tnum text-rm-sm text-rm-on-navy">{o.phone}</p>}
            </div>
          ))}
        </div>
      </div>
      <div className={wrap}><Rules className="pb-10 opacity-60" /></div>
    </section>
  )
}
