'use client'

/**
 * Live preview frame for the team editor: the new (round 3) Team page's leadership card and list
 * row for the person being edited. Clicking either opens the real profile window.
 */
import { Section, SectionHead } from '@/components/preview3/ui'
import { LeadCard, MemberRow } from '@/components/preview3/pages/team/team-page'
import { ProfileModalRoot } from '@/components/preview3/pages/team/profile-modal'
import { usePreviewDraft } from '@/components/admin/preview-pane'
import type { TeamMember } from '@/lib/team-data'

const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

export default function TeamPreviewFrame() {
  const draft = usePreviewDraft<TeamMember>()
  if (!draft) return <p className="p-10 text-center text-sm text-slate-400">Loading preview…</p>

  // No photo yet: a transparent pixel lets the card's grey photo background show instead of crashing next/image
  const m = { ...draft, imageUrl: draft.imageUrl || BLANK }
  return (
    <ProfileModalRoot>
      {/* The site header is transparent over a blue hero; this band keeps it legible above the preview */}
      <div aria-hidden className="h-24 bg-[#1E90FF] md:h-28" />
      <Section labelledBy="pv-lead">
        <SectionHead id="pv-lead" title="As a leadership card" intro="Click the card to open the profile window visitors see." />
        <ul className="mt-10 grid grid-cols-2 items-start gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          <LeadCard m={m} />
        </ul>
      </Section>
      <Section t="paper" labelledBy="pv-row">
        <SectionHead id="pv-row" title="In the full team list" />
        <ul className="mt-12 border-t border-[#071A3D]">
          <MemberRow m={m} />
        </ul>
      </Section>
    </ProfileModalRoot>
  )
}
