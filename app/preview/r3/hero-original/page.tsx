import { permanentRedirect } from 'next/navigation'

/** The original-hero homepage is now the round 3 homepage itself; old links land there. */
export default function HeroOriginalMoved() {
  permanentRedirect('/preview/r3')
}
