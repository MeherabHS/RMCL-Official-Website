import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import Link from '@/components/preview3/r3-link'
import { CloseCta, PageHero, Section } from '@/components/preview3/ui'

type Tile = { id: string; title: string; description: string; image: string; slug: string }

/** Round 3 page for one CMS About tile; shared by /preview/r3/about/[slug] and the admin live preview. */
export function R3AboutItem({ item, related }: { item: Tile; related: Tile[] }) {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About', href: '/#sectors' }, { label: item.title }]}
        title={item.title}
        intro={item.description}
        photo={item.image ? { src: item.image, alt: '' } : undefined}
      />

      {related.length > 0 && (
        <Section t="paper" labelledBy="r3-other-sectors">
          <h2 id="r3-other-sectors" className="display text-[clamp(2.2rem,4.6vw,4rem)] font-bold text-[#071A3D]">
            Other sectors
          </h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.id}>
                <Link href={`/about/${r.slug}`} className="r3-glass r3-lift group flex h-full flex-col overflow-hidden rounded-[20px]">
                  {r.image && (
                    <div className="r3-zoom-frame relative aspect-[16/10]">
                      <Image src={r.image} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <span className="display text-[clamp(1.4rem,2vw,1.8rem)] font-semibold !leading-[1.1] text-[#071A3D] group-hover:text-[#0F6FE0]">
                      {r.title}
                    </span>
                    <span className="mt-3 line-clamp-3 flex-1 text-[15.5px] leading-[1.55] text-[#5B6782]">{r.description}</span>
                    <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-[#071A3D]">
                      Read more <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <CloseCta />
    </>
  )

}
