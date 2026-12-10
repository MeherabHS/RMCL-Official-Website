import Image from 'next/image'
import Link from 'next/link'

/** RMCL logo. `white` uses the white-wordmark version for navy grounds. */
export function Logo({ tone = 'color', className = 'h-9 w-auto', href = '#top' }: { tone?: 'color' | 'white'; className?: string; href?: string }) {
  const src = tone === 'white' ? '/assets/brand/rmcl-logo-white.png' : '/assets/rmcl-logo.png'
  return (
    <Link href={href} className="inline-flex shrink-0" aria-label="Research and Management Consultants Ltd, home">
      <Image src={src} alt="" width={1200} height={381} preload className={className} />
    </Link>
  )
}

/** The logo's three sky-blue rules. */
export function Rules({ className = '' }: { className?: string }) {
  return (
    <div className={`rm-rules ${className}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  )
}
