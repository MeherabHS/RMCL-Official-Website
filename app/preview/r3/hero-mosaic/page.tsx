import type { Metadata } from 'next'
import HeroSection from '@/components/blocks/hero-section'
import { HeroReveal } from '@/components/preview3/hero-reveal'
import { GlobeMosaic } from '@/components/preview3/globe'
import { P } from '@/components/preview3/photos'
import Intro from '@/components/preview3/statement'

export const metadata: Metadata = { title: 'Round 3: Hero option 1, globe mosaic' }

const MOSAIC = [
  P.officeValues, P.healthWorker, P.ricePlanting, P.household, P.dialogueKe, P.surveyInterview,
  P.smallholdersKe, P.focusGroupWomen, P.charCrossing, P.dataTeam, P.marketKe, P.consultation,
  P.classroom, P.greenhouseKe, P.focusGroupVillage, P.officeWall, P.livelihoods, P.workshopTable,
]

/**
 * Demo of hero option 1 for comparison with the homepage (option 2): the white live hero with the
 * big globe on the right, each tile a different photograph that swaps on its own schedule.
 */
export default function HeroMosaicDemo() {
  return (
    <>
      <HeroReveal />
      <div data-hero-tone="light" data-live-hero>
        <HeroSection
          bottomRamp={false}
          wide
          media={
            // Taller than the hero so it bleeds under the header and off the bottom; fades so the crop reads as a bleed
            <div className="absolute inset-0 flex items-center justify-center [mask-image:linear-gradient(to_bottom,transparent,#000_15%,#000_75%,transparent)] lg:[mask-image:linear-gradient(to_bottom,#000_75%,transparent)]">
              <GlobeMosaic
                photos={MOSAIC}
                label="The RMCL globe made of photographs: the RMCL office and fieldwork in Bangladesh and Kenya"
                className="h-[150%] shrink-0"
              />
            </div>
          }
          textInsetClassName="px-5 md:px-10 lg:pl-[max(40px,calc((100%_-_1440px)/2_+_40px))] xl:pl-[max(64px,calc((100%_-_1440px)/2_+_64px))]"
        />
      </div>
      <Intro />
    </>
  )
}
