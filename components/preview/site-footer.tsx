import Link from 'next/link'
import { Logo, Rules } from './brand'
import { offices, sectors } from '@/lib/preview-content'

/** Shared footer: both offices given equal weight, one set of links, one legal line. */
export default function SiteFooter() {
  return (
    <footer className="bg-rm-deep text-rm-on-navy">
      <div className="mx-auto max-w-[1240px] px-[max(20px,env(safe-area-inset-left))] pb-10 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="grid content-start gap-5">
            <Logo tone="white" className="h-10 w-auto" />
            <p className="max-w-[34ch] text-rm-sm leading-relaxed">
              Research, evaluation and technical assistance for public programmes in Bangladesh and Kenya.
            </p>
          </div>
          {offices.map((o) => (
            <div key={o.id} className="grid content-start gap-2 text-rm-sm">
              <h2 className="font-rm-display text-rm-lg font-semibold text-white">
                {o.city} <span className="font-medium text-rm-soft">· {o.role}</span>
              </h2>
              <p className="max-w-[30ch] leading-relaxed">{o.address}</p>
              {o.phone && <p className="tnum">{o.phone}</p>}
              <p>{o.email}</p>
            </div>
          ))}
          <div className="grid content-start gap-2 text-rm-sm">
            <h2 className="font-rm-display text-rm-lg font-semibold text-white">Sectors</h2>
            <ul className="grid gap-1.5">
              {sectors.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="hover:text-white hover:underline underline-offset-4">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Rules className="mt-14 opacity-70" />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-rm-xs text-rm-soft">
          <p>© 2026 Research and Management Consultants Ltd</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <a href="https://bd.linkedin.com/company/rm-consultants-asia" className="hover:text-white">LinkedIn</a>
            <a href="https://www.facebook.com/RM.Consultants.Ltd/" className="hover:text-white">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
