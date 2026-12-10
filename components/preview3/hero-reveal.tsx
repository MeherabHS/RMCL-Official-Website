import { GLOBE_TILES } from './globe'

/**
 * Load intro for the round 3 homepage and team page: a bright blue screen whose RMCL globe tiles open one by one
 * as windows onto the hero, then the view zooms into the largest tile until the hero fills the screen.
 * CSS only (.r3-reveal in r3.css); skipped for reduced motion and never blocks clicks.
 * shortcut: replays on every visit; gate it with sessionStorage if the owner finds that tiring.
 * `fill` is the cover colour: pass navy over a hero that is itself bright blue, or the globe windows vanish.
 */
export function HeroReveal({ fill = '#1E90FF' }: { fill?: string }) {
  return (
    // viewBox centres the 400x743 globe at 40% of the screen height
    <svg aria-hidden focusable="false" className="r3-reveal" viewBox="-265 -557.5 930 1858">
      <mask id="r3-reveal-hole" maskUnits="userSpaceOnUse" x="-10000" y="-10000" width="20000" height="20000">
        <rect x="-10000" y="-10000" width="20000" height="20000" fill="#fff" />
        {GLOBE_TILES.map((d, i) => (
          <path key={i} d={d} className="r3-reveal-tile" style={{ animationDelay: `${0.15 + i * 0.04}s` }} />
        ))}
      </mask>
      <g className="r3-reveal-zoom">
        <rect x="-10000" y="-10000" width="20000" height="20000" fill={fill} mask="url(#r3-reveal-hole)" />
      </g>
    </svg>
  )
}
