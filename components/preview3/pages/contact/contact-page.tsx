import Image from 'next/image'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import Link from '@/components/preview3/r3-link'
import { Accent, CheckList, PageHero, Section, SectionHead } from '@/components/preview3/ui'
import { P } from '@/components/preview3/photos'
import ContactForm from './contact-form'
import CopyButton from './copy-button'

/** Same lists and office details as the live contact page (components/ui/contact-page.tsx). */
const supportAreas = [
  'Research design and evaluation assignments',
  'Public health and health systems studies',
  'Monitoring, evaluation and learning (MEL)',
  'Gender, GBV and social protection programs',
  'Climate, livelihoods and sustainable development',
  'Data analytics and digital systems',
  'Proposal development and technical writing',
  'Capacity building and training',
]

const DHAKA_ADDRESS = '1286/3 Begum Rokeya Sarani, Level: A-05, Kazipara, Dhaka-1216, Bangladesh.'
const NAIROBI_ADDRESS = 'P.O. Box 201 - 00200, Nbaruk Road, Golf Course, Nairobi, Kenya.'

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        photo={P.officeWall}
        title={
          <>
            Let&apos;s discuss your next <Accent t="blue">assignment</Accent>
          </>
        }
        intro="Connect with our team for research, monitoring and evaluation, public health, governance, climate, and development consulting opportunities."
      >
        <ul className="flex flex-col gap-x-10 gap-y-3 sm:flex-row sm:flex-wrap">
          <li>
            <a href="mailto:info@rm-consultants.asia" className="r3-link inline-flex min-h-11 items-center gap-3 text-[clamp(1.15rem,1.8vw,1.5rem)] font-semibold text-white">
              <Mail className="h-5 w-5" aria-hidden /> info@rm-consultants.asia
            </a>
          </li>
          <li>
            <a href="tel:+8801842991971" className="r3-link inline-flex min-h-11 items-center gap-3 text-[clamp(1.15rem,1.8vw,1.5rem)] font-semibold text-white">
              <Phone className="h-5 w-5" aria-hidden /> +880-1842-991971
            </a>
          </li>
        </ul>
      </PageHero>

      <Section labelledBy="r3-inquiry-title">
        <div className="grid gap-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <div>
            <SectionHead
              id="r3-inquiry-title"
              size="md"
              title={
                <>
                  Tell us about the <Accent>project</Accent>
                </>
              }
            />
            <p className="mt-5 text-[17px] leading-[1.65] text-[#5B6782]">Our team will respond within two business days.</p>
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>

          <aside aria-labelledby="r3-support-title" className="lg:pt-2">
            <h2 id="r3-support-title" className="display text-[clamp(1.6rem,2.4vw,2.2rem)] font-bold text-[#071A3D]">
              How we can support
            </h2>
            <div className="mt-6">
              <CheckList items={supportAreas} cols={1} />
            </div>
            <div className="r3-glass mt-12 rounded-[22px] p-7 md:p-8">
              <h3 className="display text-[1.6rem] font-bold text-[#071A3D]">Working with RMCL</h3>
              <p className="mt-3 text-[16.5px] leading-[1.65] text-[#3D4A63]">
                RMCL works with governments, development partners, NGOs, academic institutions, and private sector organizations to deliver evidence-driven
                research, evaluation, and consulting solutions.
              </p>
              <Link href="/team" className="r3-link mt-4 inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold text-[#071A3D]">
                Meet our consulting team <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      <Section t="navy" labelledBy="r3-offices-title">
        <SectionHead
          id="r3-offices-title"
          t="navy"
          title={
            <>
              Two offices, <Accent t="navy">one</Accent> team
            </>
          }
        />
        <div className="mt-10 grid gap-6 md:mt-12 lg:grid-cols-[1.3fr_1fr]">
          <article className="grid overflow-hidden rounded-[24px] bg-white/[0.05] md:grid-cols-[1fr_1.1fr]">
            <div className="relative min-h-[300px] md:min-h-full">
              <Image src="/assets/hero-bg-v2.jpeg" alt="The values wall in the RMCL office in Dhaka" fill sizes="(min-width: 1024px) 28vw, (min-width: 768px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col p-7 md:p-9">
              <p className="r3-label text-[#7FD3FF]">Dhaka office</p>
              <h3 className="display mt-3 text-[clamp(2.4rem,4vw,3.6rem)] font-bold">Bangladesh Headquarters</h3>
              <address className="mt-5 text-[17px] not-italic leading-[1.6] text-white/85">
                1286/3 Begum Rokeya Sarani, Level: A-05
                <br />
                Kazipara, Dhaka-1216, Bangladesh.
              </address>
              <ul className="mt-6 grid gap-1 border-t border-white/15 pt-5 text-[16px]">
                <li>
                  <a href="tel:+8801842991971" className="r3-link inline-flex min-h-11 items-center gap-3 text-white">
                    <Phone className="h-4 w-4 text-[#7FD3FF]" aria-hidden /> +880-1842-991971
                  </a>
                </li>
                <li>
                  <a href="tel:+8801740190053" className="r3-link inline-flex min-h-11 items-center gap-3 text-white">
                    <Phone className="h-4 w-4 text-[#7FD3FF]" aria-hidden /> +880-1740-190053
                  </a>
                </li>
                <li>
                  <a href="mailto:info@rm-consultants.asia" className="r3-link inline-flex min-h-11 items-center gap-3 text-white">
                    <Mail className="h-4 w-4 text-[#7FD3FF]" aria-hidden /> info@rm-consultants.asia
                  </a>
                </li>
              </ul>
              <div className="mt-6 text-white">
                <CopyButton text={DHAKA_ADDRESS} label="Copy address" />
              </div>
            </div>
          </article>

          <article className="r3-on-blue flex flex-col overflow-hidden rounded-[24px] bg-[#1E90FF] text-white">
            {/* No photo of the Nairobi office yet: a licensed Kenya field stand-in (see photo-credits.json) */}
            <div className="relative h-[180px] md:h-[200px]">
              <Image src={P.dialogueKe.src} alt={P.dialogueKe.alt} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col p-7 md:p-9">
              <p className="r3-label text-[#071A3D]">Kenya office</p>
              <h3 className="display mt-3 text-[clamp(2.4rem,4vw,3.6rem)] font-bold">East Africa Regional Office</h3>
              <address className="mt-5 text-[17px] not-italic leading-[1.6] text-[#071A3D]">
                P.O. Box 201 - 00200, Nbaruk Road,
                <br />
                Golf Course, Nairobi, Kenya.
              </address>
              <div className="mt-6 flex items-center gap-4 border-t border-white/35 pt-5">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-white/40">
                  <Image src="/assets/may-maloba.png" alt="" fill sizes="112px" quality={90} className="object-cover object-top" />
                </span>
                <span>
                  <span className="block text-[17px] font-semibold">Dr. May H. Maloba</span>
                  <span className="block text-[14px] text-[#071A3D]">Country Director, RMCL Kenya</span>
                </span>
              </div>
              <div className="mt-6 text-[#071A3D]">
                <CopyButton text={NAIROBI_ADDRESS} label="Copy address" />
              </div>
            </div>
          </article>
        </div>
      </Section>
    </>
  )
}
