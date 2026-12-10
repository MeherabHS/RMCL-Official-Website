import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import credits from '@/components/preview3/photo-credits.json'
import { PageHero, Section } from '@/components/preview3/ui'
import { P } from '@/components/preview3/photos'

// Attribution page for the licensed stand-in photos: reachable and followed, but kept out of search (thin content)
export const metadata: Metadata = {
  ...r3Meta('/credits', 'Photo credits', 'Credits and licences for the field photographs used on the RMCL website.'),
  robots: { index: false, follow: true },
}

export default function Credits() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Photo credits' }]}
        title="Photo credits"
        photo={P.officeValues}
        intro="Field photographs on this site come from Wikimedia Commons and are used under the licences below."
      />
      <Section>
        <ul className="max-w-[52rem] border-t border-[#071A3D]">
          {credits.map((c) => (
            <li key={c.file} className="border-b border-[#DBE3EF] py-6">
              <a href={c.source} className="r3-link text-[18px] font-semibold text-[#071A3D]">
                {c.title}
              </a>
              <p className="mt-1 text-[15px] text-[#5B6782]">
                {c.by} ·{' '}
                <a href={c.licenceUrl} className="r3-link">
                  {c.licence}
                </a>
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
