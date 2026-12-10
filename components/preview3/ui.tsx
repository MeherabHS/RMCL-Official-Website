/**
 * Round 3 page building blocks, shared by every public page (app/(site)).
 * Server components; no client JS. Use these before writing page-specific markup.
 *
 * Tones: 'white' | 'paper' (#F4F7FB) | 'blue' (#1E90FF) | 'navy' (#071A3D).
 * On blue, body text is navy (#071A3D) for contrast; headings are white with one serif accent word.
 */
import Image from 'next/image'
import type { ReactNode } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import Link from './r3-link'
import { frameClass, imgClass, type Photo } from './photos'
import { RmclGlobe } from './globe'

export type Tone = 'white' | 'paper' | 'blue' | 'navy'

const TONE: Record<Tone, { bg: string; text: string; label: string; body: string; line: string; accent: string }> = {
  white: { bg: 'r3-aurora', text: 'text-[#071A3D]', label: 'text-[#0B63CE]', body: 'text-[#5B6782]', line: 'border-[#DBE3EF]', accent: 'text-[#1E90FF]' },
  paper: { bg: 'r3-aurora r3-aurora-alt', text: 'text-[#071A3D]', label: 'text-[#0B63CE]', body: 'text-[#5B6782]', line: 'border-[#DBE3EF]', accent: 'text-[#1E90FF]' },
  blue: { bg: 'r3-on-blue bg-[#1E90FF]', text: 'text-white', label: 'text-[#071A3D]', body: 'text-[#071A3D]', line: 'border-white/35', accent: 'text-[#071A3D]' },
  navy: { bg: 'bg-[#071A3D]', text: 'text-white', label: 'text-[#7FD3FF]', body: 'text-white/75', line: 'border-white/15', accent: 'text-[#7FD3FF]' },
}
export const tone = (t: Tone) => TONE[t]

/** One serif italic accent word inside a display heading. */
export function Accent({ children, t = 'white' }: { children: ReactNode; t?: Tone }) {
  return <span className={`serif font-normal ${TONE[t].accent}`}>{children}</span>
}

export type Crumb = { label: string; href?: string }

/**
 * Blue page hero (the header is transparent over it). Title is the page's h1.
 * `photo` adds a framed photograph on the right on large screens and under the text on small ones.
 */
export function PageHero({
  label,
  title,
  intro,
  crumbs,
  photo,
  aside,
  children,
}: {
  label?: string
  title: ReactNode
  intro?: ReactNode
  crumbs?: Crumb[]
  photo?: Photo
  /** Right-hand panel (facts, contacts) when the page has no photograph for the hero. */
  aside?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="r3-on-blue relative overflow-hidden bg-[#1E90FF] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[20%] -top-[40%] h-[100vh] w-[70vw] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(127,211,255,0.5), rgba(30,144,255,0))' }}
      />
      {/* RMCL globe mark: off the bottom-left corner behind the intro and buttons, never behind the photo.
          Phones: off the right edge behind the text (the photo sits below the text there). */}
      <RmclGlobe className="absolute -right-[20%] -top-[4%] h-[112%] w-auto opacity-[0.14] lg:-bottom-[42%] lg:-left-[7%] lg:right-auto lg:top-auto lg:h-[118%] lg:opacity-[0.2]" />
      <div className={`r3-wrap relative grid gap-12 pb-12 pt-28 md:pb-16 md:pt-32 ${photo || aside ? 'lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16' : ''}`}>
        <div>
          {crumbs && crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-6 md:mb-8">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] font-medium text-[#071A3D]">
                {crumbs.map((c, i) => (
                  <li key={i} className="flex items-center gap-2">
                    {c.href ? (
                      <Link href={c.href} className="r3-link inline-flex min-h-10 items-center md:min-h-0">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="font-semibold text-[#071A3D]">
                        {c.label}
                      </span>
                    )}
                    {i < crumbs.length - 1 && <span aria-hidden className="text-[#071A3D]/50">/</span>}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {label && <p className="r3-label mb-6 text-[#071A3D]">{label}</p>}
          <h1 className="display max-w-[20ch] text-[clamp(2.2rem,3.9vw,3.8rem)] font-bold">{title}</h1>
          {intro && <div className="mt-6 max-w-[40rem] text-[clamp(1.05rem,1.3vw,1.2rem)] leading-[1.6] text-[#071A3D]">{intro}</div>}
          {children && <div className="mt-10">{children}</div>}
        </div>
        {aside && !photo && <div>{aside}</div>}
        {photo && (
          <div
            className={`relative overflow-hidden rounded-[22px] ${frameClass(photo)} ${
              photo.portrait
                ? 'aspect-[3/4] w-full max-w-[400px] lg:h-[460px] lg:w-auto lg:max-w-none lg:justify-self-end'
                : 'aspect-[4/3] lg:max-h-[460px] lg:w-full'
            }`}
          >
            <Image src={photo.src} alt={photo.alt} fill preload sizes={photo.portrait ? "400px" : "(min-width: 1024px) 36vw, 100vw"} className={imgClass(photo)} />
          </div>
        )}
      </div>
    </section>
  )
}

/** A full-width band with the shared content width. */
export function Section({
  id,
  t = 'white',
  className = '',
  children,
  labelledBy,
}: {
  id?: string
  t?: Tone
  className?: string
  children: ReactNode
  labelledBy?: string
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${TONE[t].bg} ${TONE[t].text} scroll-mt-20 py-12 md:py-16 ${className}`}>
      <div className="r3-wrap">{children}</div>
    </section>
  )
}

/** Label, display h2 and an optional intro to the right. */
export function SectionHead({
  id,
  label,
  title,
  intro,
  t = 'white',
  size = 'lg',
}: {
  id?: string
  label?: string
  title: ReactNode
  intro?: ReactNode
  t?: Tone
  size?: 'lg' | 'md'
}) {
  return (
    <div className={`grid gap-8 ${intro ? 'md:grid-cols-[1fr_minmax(0,26rem)] md:items-end md:gap-16' : ''}`}>
      <div>
        {label && <p className={`r3-label mb-6 ${TONE[t].label}`}>{label}</p>}
        <h2 id={id} className={`display font-bold ${size === 'lg' ? 'text-[clamp(2.2rem,4.6vw,4.4rem)]' : 'text-[clamp(1.9rem,3.4vw,3.2rem)]'}`}>
          {title}
        </h2>
      </div>
      {intro && <div className={`text-[17px] leading-[1.65] ${TONE[t].body}`}>{intro}</div>}
    </div>
  )
}

/** Numbered rows: big index, a heading-sized line, optional body. */
export function NumberedRows({ items, t = 'white' }: { items: { title: string; body?: string }[]; t?: Tone }) {
  return (
    <ol className={`border-t ${t === 'blue' || t === 'navy' ? 'border-current/60' : 'border-[#071A3D]/80'}`}>
      {items.map((it, i) => (
        <li key={i} className={`grid grid-cols-[2.5rem_1fr] gap-4 border-b py-6 md:grid-cols-[4rem_1fr] md:gap-6 md:py-7 ${TONE[t].line}`}>
          <span className={`pt-1.5 text-[14px] font-medium tabular-nums ${TONE[t].label}`}>{String(i + 1).padStart(2, '0')}</span>
          <span>
            <span className="display block text-[clamp(1.35rem,2.2vw,2rem)] font-semibold !leading-[1.12]">{it.title}</span>
            {it.body && <span className={`mt-2 block max-w-[46rem] text-[16px] leading-[1.6] ${TONE[t].body}`}>{it.body}</span>}
          </span>
        </li>
      ))}
    </ol>
  )
}

/** A two-column check list. */
export function CheckList({ items, t = 'white', cols = 2 }: { items: string[]; t?: Tone; cols?: 1 | 2 }) {
  return (
    <ul className={`grid gap-x-10 ${cols === 2 ? 'md:grid-cols-2' : ''}`}>
      {items.map((it) => (
        <li key={it} className={`flex gap-4 border-b py-5 text-[17px] leading-[1.5] ${TONE[t].line}`}>
          <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${t === 'blue' ? 'bg-white text-[#1E90FF]' : 'bg-[#1E90FF] text-white'}`}>
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  )
}

/** Long-form paragraphs at reading width. */
export function Prose({ paragraphs, t = 'white', lead = true }: { paragraphs: string[]; t?: Tone; lead?: boolean }) {
  return (
    <div className="grid max-w-[46rem] gap-6">
      {paragraphs.map((p, i) => (
        <p key={i} className={i === 0 && lead ? `max-w-[38rem] text-[clamp(1.1rem,1.4vw,1.3rem)] leading-[1.55] ${TONE[t].text}` : `text-[17px] leading-[1.75] ${TONE[t].body}`}>
          {p}
        </p>
      ))}
    </div>
  )
}

/** Pill button with the round arrow; fills with a liquid wave on hover (.r3-btn in r3.css). Outline is the quieter one. */
export function ButtonLink({ href, children, variant = 'blue' }: { href: string; children: ReactNode; variant?: 'blue' | 'dark' | 'light' | 'outline' }) {
  return (
    <Link href={href} className={`r3-btn r3-btn-${variant}`}>
      {children}
      <span className="r3-btn-dot" aria-hidden>
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </Link>
  )
}

/** Blue, type-led closing call to action used at the end of every page. */
export function CloseCta({
  label,
  title,
  body,
  action = 'Request a proposal',
}: {
  label?: string
  title?: ReactNode
  body?: ReactNode
  action?: string
}) {
  return (
    <section aria-labelledby="r3-close-title" className="r3-on-blue relative overflow-hidden bg-[#1E90FF] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[40%] -left-[10%] h-[100vh] w-[70vw] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(127,211,255,0.5), rgba(30,144,255,0))' }}
      />
      {/* RMCL globe on the right, mirroring the page banner's globe on the left */}
      <RmclGlobe className="absolute -right-[24%] -top-[8%] h-[116%] w-auto opacity-[0.14] sm:-right-[12%] lg:-right-[2%] lg:-top-[16%] lg:h-[132%] lg:opacity-[0.2]" />
      <div className="r3-wrap relative py-12 md:py-16">
        {label && <p className="r3-label mb-8 text-[#071A3D]">{label}</p>}
        <h2 id="r3-close-title" className="display max-w-[20ch] text-[clamp(2.1rem,4.2vw,4rem)] font-bold">
          {title ?? (
            <>
              Have a question that needs <Accent t="blue">evidence?</Accent>
            </>
          )}
        </h2>
        {body && <p className="mt-8 max-w-[40rem] text-[clamp(1.05rem,1.35vw,1.25rem)] leading-[1.6] text-[#071A3D]">{body}</p>}
        <div className="mt-12 flex flex-col gap-8 border-t border-white/35 pt-8 md:flex-row md:items-center md:justify-between">
          <a href="mailto:info@rm-consultants.asia" className="r3-link display self-start text-[clamp(1.6rem,3.4vw,3rem)] font-semibold">
            info@rm-consultants.asia
          </a>
          <ButtonLink href="/contact" variant="dark">
            {action}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
