import Image from 'next/image'

/**
 * A report's cover. Uses RMCL's real cover when one exists; otherwise a typeset cover in the
 * house style (navy, title, the logo's three rules). Never a stock picture.
 */
export default function ReportCover({ title, kind, cover, className = '' }: { title: string; kind: string; cover: string | null; className?: string }) {
  if (cover) {
    return (
      <div className={`relative aspect-[1/1.414] overflow-hidden border border-rm-line bg-white shadow-[0_18px_40px_-18px_rgba(11,26,58,0.35)] ${className}`}>
        <Image src={cover} alt={`Cover of ${title}`} fill sizes="(min-width: 1024px) 360px, 60vw" className="object-cover" />
      </div>
    )
  }
  return (
    <div className={`relative grid aspect-[1/1.414] content-between overflow-hidden bg-rm-navy p-[9%] text-white shadow-[0_18px_40px_-18px_rgba(11,26,58,0.35)] ${className}`} aria-hidden="true">
      <span className="text-[clamp(0.6rem,1.1vw,0.8rem)] font-medium text-rm-on-navy">{kind}</span>
      <span className="font-rm-display text-[clamp(1rem,2vw,1.5rem)] font-semibold leading-[1.1]">{title}</span>
      <span className="grid gap-[3px]">
        <span className="h-[3px] bg-rm-sky" />
        <span className="h-[3px] bg-rm-sky" />
        <span className="h-[3px] bg-rm-sky" />
      </span>
    </div>
  )
}
