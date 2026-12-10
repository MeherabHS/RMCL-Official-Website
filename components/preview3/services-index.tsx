import Image from 'next/image'
import Link from './r3-link'
import { ArrowRight } from 'lucide-react'
import { homepageServices } from '@/lib/homepage-services-data'
import { P, type Photo } from './photos'

/** One relevant photograph per service (general images only, never a project report cover). */
const PHOTO: Record<string, Photo> = {
  research: P.surveyInterview,
  'technical-assistance': P.workshopNotes,
  'training-capacity': P.workshopTable,
  'monitoring-evaluation': P.focusGroupWomen,
  'data-analytics': P.dataTeam,
  'policy-strategic': P.consultation,
  'digital-ict': P.digital,
  'baseline-assessments': P.focusGroupVillage,
}

const HREF: Record<string, string> = {
  research: '/services/research',
  'technical-assistance': '/services/technical-assistance-project-management',
  'training-capacity': '/services/training-capacity-development',
  'monitoring-evaluation': '/services/monitoring-evaluation',
  'data-analytics': '/services/data-analytics-reporting',
  'policy-strategic': '/services/policy-development-strategic-advisory',
  'digital-ict': '/services/digital-transformation-ict-solutions',
  'baseline-assessments': '/service-lines/baseline-assessments',
}

const SHORT: Record<string, string> = {
  research: 'Research',
  'technical-assistance': 'Technical assistance',
  'training-capacity': 'Training & capacity',
  'monitoring-evaluation': 'Monitoring & evaluation',
  'data-analytics': 'Data analytics',
  'policy-strategic': 'Policy & strategy',
  'digital-ict': 'Digital & ICT',
  'baseline-assessments': 'Baseline to endline',
}

/** The eight services as rows, each with its own photograph. */
export default function ServicesIndex() {
  return (
    <section id="services" aria-labelledby="r3-services-title" className="r3-aurora r3-aurora-alt scroll-mt-20 pb-12 pt-8 md:pb-16 md:pt-10">
      <div className="r3-wrap">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h2 id="r3-services-title" className="display text-[clamp(2.2rem,4.6vw,4.4rem)] font-bold text-[#071A3D]">
              Eight services, <span className="serif font-normal text-[#1E90FF]">one</span> project cycle
            </h2>
          </div>
          <p className="max-w-[26rem] text-[17px] leading-[1.65] text-[#5B6782]">
            From the first baseline to the policy note at the end, one team carries the evidence through every stage.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 lg:grid-cols-2">
          {homepageServices.map((s, i) => {
            const photo = PHOTO[s.id] ?? P.officeValues
            return (
              <li key={s.id}>
                <Link
                  href={HREF[s.id] ?? '#services'}
                  className="r3-glass r3-lift group grid h-full grid-cols-[7rem_1fr] items-start gap-5 rounded-[22px] p-3 pr-4 sm:grid-cols-[9.5rem_1fr_auto] sm:gap-6 sm:pr-6"
                >
                  <span className="r3-zoom-frame relative block aspect-[4/3] overflow-hidden rounded-[14px] bg-[#DBE3EF]">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 640px) 152px, 112px" className={`object-cover ${photo.position ?? ''}`} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] font-medium tabular-nums text-[#0B63CE]">{String(i + 1).padStart(2, '0')}</span>
                    <span className="display mt-1 block text-[clamp(1.3rem,2vw,1.7rem)] font-semibold !leading-[1.1] text-[#071A3D] transition-colors group-hover:text-[#0F6FE0]">
                      {SHORT[s.id] ?? s.title}
                      <span className="sr-only">: {s.title}</span>
                    </span>
                    <span className="mt-1.5 block text-[15px] leading-[1.5] text-[#5B6782]">{s.description}</span>
                  </span>
                  <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#071A3D]/15 text-[#071A3D] transition-[background-color,border-color,color] duration-300 group-hover:border-[#1E90FF] group-hover:bg-[#1E90FF] group-hover:text-white sm:flex">
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
