import type { Metadata } from 'next'
import { r3Meta } from '@/components/preview3/seo'
import { LegalLayout } from '@/components/preview3/pages/legal/legal-layout'
import { PrivacyBody, PrivacyNote, privacyIntro, privacyToc } from '@/components/preview3/pages/legal/privacy-content'

export const metadata: Metadata = r3Meta(
  '/privacy',
  'Privacy Policy',
  'How Research and Management Consultants Ltd collects, uses and protects personal information on rm-consultants.asia.',
)

export default function PrivacyPageR3() {
  return (
    <LegalLayout
      title="Privacy Policy"
      intro={privacyIntro}
      updated="May 2026"
      toc={privacyToc}
      note={<PrivacyNote />}
      related={[
        { label: 'Terms of Use', href: '/terms' },
        { label: 'Contact', href: '/contact' },
        { label: 'Home', href: '/' },
      ]}
    >
      <PrivacyBody />
    </LegalLayout>
  )
}
