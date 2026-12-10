import Link from '@/components/preview3/r3-link'
import { JsonLd } from '@/lib/jsonld'
import { Accent, Section, SectionHead } from '@/components/preview3/ui'
import type { Faq } from '@/components/preview3/pages/services/faqs'

/**
 * Questions people search for, answered in full in the page text (not collapsed), with FAQPage data that
 * mirrors the visible text word for word. Used by the service pages and the homepage.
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
          {faqs.map((f) => (
            <div key={f.q} className="border-b border-[#DBE3EF] py-7">
              <h3 className="display text-[clamp(1.2rem,1.7vw,1.5rem)] font-semibold !leading-[1.25] text-[#071A3D]">{f.q}</h3>
              <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.7] text-[#5B6782]">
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
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
