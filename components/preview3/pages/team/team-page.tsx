import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Accent, CloseCta, PageHero, Section, SectionHead } from '@/components/preview3/ui'
import { P } from '@/components/preview3/photos'
import type { TeamMember } from '@/lib/team-data'
import { ProfileModalRoot, ProfileTrigger } from './profile-modal'

/** Leaders get the large cards; everyone else is listed below. People are listed in lib/team-data.ts order (the live site's). */
export default function TeamPage({ leads, rest }: { leads: TeamMember[]; rest: TeamMember[] }) {

  return (
    <ProfileModalRoot>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Team' }]}
        title={
          <>
            Expert practitioners. <Accent t="blue">Global</Accent> reach.
          </>
        }
        intro="RMCL's team of specialist researchers, evaluators, field managers, data analysts and policy advisors brings academic rigour and field-tested expertise to every engagement. Select a profile to read each person's background and areas of expertise."
        photo={P.officeValues}
      />

      <Section labelledBy="r3-lead-title">
        <SectionHead
          id="r3-lead-title"
          title={
            <>
              The people who <Accent>lead</Accent> the work
            </>
          }
          intro="Directors, senior advisors and practice heads in Dhaka and Nairobi."
        />
        <ul className="mt-10 grid grid-cols-2 items-start gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 md:mt-12">
          {leads.map((m) => (
            <LeadCard key={m.id} m={m} />
          ))}
        </ul>
      </Section>

      <Section t="paper" labelledBy="r3-team-title">
        <SectionHead
          id="r3-team-title"
          title={
            <>
              Researchers, evaluators and <Accent t="paper">field</Accent> leads
            </>
          }
          intro={`${rest.length} specialists across qualitative research, MEAL, TVET, data systems, climate, field operations and client relations.`}
        />
        <ul className="mt-16 border-t border-[#071A3D] md:mt-12">
          {rest.map((m) => (
            <MemberRow key={m.id} m={m} />
          ))}
        </ul>
      </Section>

      <CloseCta
        title={
          <>
            Put our <Accent t="blue">team</Accent> on your question
          </>
        }
        body="Ready to engage RMCL's expertise for your organisation? Tell us about the assignment."
        action="Request a consultation"
      />
    </ProfileModalRoot>
  )
}

/** Leadership card (photo, name, role); opens the profile. Also used by the admin live preview. */
export function LeadCard({ m }: { m: TeamMember }) {
  return (
    <li className="r3-lift group relative rounded-[18px]">
      <ProfileTrigger member={m} />
      <div className="r3-zoom-frame relative aspect-[4/5] overflow-hidden rounded-[18px] bg-[#DBE3EF]">
        <Image src={m.imageUrl} alt={`Portrait of ${m.name}`} fill sizes="(min-width: 1024px) 24vw, 48vw" quality={90} className="object-cover object-top" />
      </div>
      <h3 className="display mt-4 text-[clamp(1.2rem,2vw,1.85rem)] font-bold !leading-[1.05] text-[#071A3D]">{m.name}</h3>
      <p className="mt-2 text-[14px] leading-snug text-[#5B6782] sm:text-[15.5px]">{m.role}</p>
      <p aria-hidden className="mt-3 flex min-h-12 items-center justify-between gap-3 border-t border-[#DBE3EF] text-[15px] font-semibold text-[#071A3D]">
        View profile
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E90FF] text-white transition-transform duration-300 group-hover:-rotate-45">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </p>
    </li>
  )
}

/** Row in the full team list; opens the profile. Also used by the admin live preview. */
export function MemberRow({ m }: { m: TeamMember }) {
  return (
    <li className="group relative border-b border-[#DBE3EF]">
      <ProfileTrigger member={m} />
      <div className="grid grid-cols-[4rem_1fr_auto] items-center gap-4 py-5 md:grid-cols-[5.5rem_1.1fr_1fr_auto] md:gap-8">
          <span className="relative block aspect-square w-16 overflow-hidden rounded-[14px] bg-[#DBE3EF] md:w-[5.5rem]">
            <Image src={m.imageUrl} alt="" fill sizes="176px" quality={90} className="object-cover object-top" />
          </span>
          <span>
            <span className="display block text-[clamp(1.25rem,2vw,1.75rem)] font-bold !leading-[1.08] text-[#071A3D]">{m.name}</span>
            <span className="mt-1 block text-[15px] leading-snug text-[#5B6782] md:hidden">{m.role}</span>
          </span>
          <span className="hidden text-[15.5px] leading-snug text-[#3D4A63] md:block">
            {m.role}
            <span className="mt-1 block text-[14px] text-[#5B6782]">{m.department}</span>
          </span>
          <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full border border-[#071A3D]/15 text-[#071A3D] transition-[transform,background-color,color,border-color] duration-300 group-hover:-rotate-45 group-hover:border-[#1E90FF] group-hover:bg-[#1E90FF] group-hover:text-white">
            <ArrowUpRight className="h-5 w-5" />
          </span>
      </div>
    </li>
  )
}
