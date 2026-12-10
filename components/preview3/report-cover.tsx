import Image from 'next/image'
import { isPlaceholderImage } from '@/components/preview3/photos'

/**
 * A report's cover (round 1 publications structure). RMCL's real cover when the report has one;
 * otherwise a typeset cover in the house style: navy, the title, the logo's three stripes.
 */
export default function ReportCover({
  title,
  kind,
  cover,
  className = '',
  sizes = '(min-width: 1024px) 340px, 60vw',
  priority = false,
}: {
  title: string
  kind: string
  cover?: string | null
  className?: string
  sizes?: string
  priority?: boolean
}) {
  if (cover && !isPlaceholderImage(cover)) {
    return (
      <div className={`relative aspect-[1/1.414] overflow-hidden border border-[#DBE3EF] bg-white shadow-[0_18px_40px_-18px_rgba(11,26,58,0.35)] ${className}`}>
        <Image src={cover} alt={`Cover of ${title}`} fill preload={priority} sizes={sizes} className="object-cover object-top" />
      </div>
    )
  }
  return (
    <div
      aria-hidden
      className={`relative grid aspect-[1/1.414] content-between overflow-hidden bg-[#112755] p-[9%] text-white shadow-[0_18px_40px_-18px_rgba(11,26,58,0.35)] ${className}`}
    >
      <span className="text-[clamp(0.65rem,1.1vw,0.8rem)] font-medium text-[#C9D6EC]">{kind}</span>
      <span className="display text-[clamp(1rem,2vw,1.5rem)] font-semibold !leading-[1.1]">{title}</span>
      <span className="grid gap-[3px]">
        <span className="h-[3px] bg-[#3BB1D9]" />
        <span className="h-[3px] bg-[#3BB1D9]" />
        <span className="h-[3px] bg-[#3BB1D9]" />
      </span>
    </div>
  )
}
