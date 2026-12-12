import { GLOBE_TILES } from './globe'

// Plays once per browser session on each page that has it: the inline script marks <html data-reveal-seen> before
// paint on repeat views (and after it has played, so a client-side return to the page does not replay it).
const seenScript = `try{var d=document.documentElement,k='rmcl-reveal:'+location.pathname;if(sessionStorage.getItem(k))d.setAttribute('data-reveal-seen','');else{sessionStorage.setItem(k,'1');setTimeout(function(){d.setAttribute('data-reveal-seen','')},2400)}}catch(e){}`

/**
 * Load intro for the round 3 homepage and team page: a bright blue screen whose RMCL globe tiles open one by one
 * as windows onto the hero, then the view zooms into the largest tile until the hero fills the screen.
 * CSS only (.r3-reveal in r3.css); skipped for reduced motion and never blocks clicks.
 *
 * Performance: the zoom scales the whole <svg> element (a GPU-composited transform, drawn once and then only
 * scaled), not a group inside it, which made the browser redraw a giant masked shape on every frame and froze
 * phones. For that the viewBox is centred on the zoom point (the centre of the largest tile, 289,318), so the
 * element's own centre is the origin.
 * `fill` is the cover colour: pass navy over a hero that is itself bright blue, or the globe windows vanish.
 */
export function HeroReveal({ fill = '#1E90FF' }: { fill?: string }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: seenScript }} />
      <svg aria-hidden focusable="false" className="r3-reveal" viewBox="-176 -611 930 1858">
        <mask id="r3-reveal-hole" maskUnits="userSpaceOnUse" x="-10000" y="-10000" width="20000" height="20000">
          <rect x="-10000" y="-10000" width="20000" height="20000" fill="#fff" />
          {GLOBE_TILES.map((d, i) => (
            <path key={i} d={d} className="r3-reveal-tile" style={{ animationDelay: `${0.15 + i * 0.04}s` }} />
          ))}
        </mask>
        <rect x="-10000" y="-10000" width="20000" height="20000" fill={fill} mask="url(#r3-reveal-hole)" />
      </svg>
    </>
  )
}
