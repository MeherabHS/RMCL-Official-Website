import Link from '@/components/preview3/r3-link'
import { Plus } from 'lucide-react'
import { JsonLd } from '@/lib/jsonld'
import { Accent, Section, SectionHead } from '@/components/preview3/ui'
import type { Faq } from '@/components/preview3/pages/services/faqs'

/**
 * Questions people search for, as dropdowns whose answers stay in the page HTML, with FAQPage data that
 * mirrors that text word for word. Used by the homepage, service, contact, team and case-study pages.
 */
export function FaqSection({ faqs, id }: { faqs: Faq[]; id: string }) {
  if (!faqs.length) return null
  return (
    <Section labelledBy={id}>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead
            id={id}
            size="md"
            title={
              <>
                Common <Accent>questions</Accent>
              </>
            }
          />
        </div>
        <div className="border-t border-[#071A3D]">
          {faqs.map((f, i) => (
            // Native dropdown: keyboard and screen-reader ready with no script, and the answer stays in the HTML
            // (search engines read it; browser find-in-page opens it). The first one starts open; the shared name
            // makes the group exclusive, so opening one closes the others.
            <details key={f.q} name={id} open={i === 0} className="r3-faq border-b border-[#DBE3EF]">
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E90FF]">
                <h3 className="display text-[clamp(1.15rem,1.6vw,1.4rem)] font-semibold !leading-[1.3] text-[#071A3D]">{f.q}</h3>
                <span
                  aria-hidden
                  className="r3-faq-icon mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#071A3D]/15 text-[#071A3D]"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-7 pr-14 text-[16px] leading-[1.7] text-[#5B6782]">
                {f.a}
                {f.link && (
                  <>
                    {' '}
                    <Link href={f.link.href} className="r3-link font-semibold text-[#0B63CE]">
                      {f.link.label}
                    </Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  )
}
