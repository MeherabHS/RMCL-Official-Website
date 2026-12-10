import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import { LegalLayout } from '@/components/preview3/pages/legal/legal-layout'
import { TermsBody, TermsNote, termsIntro, termsToc } from '@/components/preview3/pages/legal/terms-content'

export const metadata: Metadata = r3Meta(
  '/terms',
  'Terms of Use',
  'Terms of use for the Research and Management Consultants Ltd website, rm-consultants.asia.',
)

export default function TermsPageR3() {
  return (
    <LegalLayout
      title="Terms of Use"
      intro={termsIntro}
      updated="May 2026"
      toc={termsToc}
      note={<TermsNote />}
      related={[
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Contact', href: '/contact' },
        { label: 'Home', href: '/' },
      ]}
    >
      <TermsBody />
    </LegalLayout>
  )
}
