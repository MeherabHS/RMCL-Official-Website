/**
 * Big status digits that fill with water: the digits are a clip path; inside, two wave layers drift
 * sideways while the water rises from empty to `level`, then bobs. CSS only (.r3-wf in r3.css);
 * reduced motion shows still water at the same level.
 */

// One wave every 160 units across 1280 (twice the 640-wide view), so sliding it 640 left loops seamlessly:
// a Q curve for the first half-wave, then smooth T continuations every 80 units
const WAVE = `M0 14 Q40 0 80 14 ${Array.from({ length: 15 }, (_, i) => `T${(i + 2) * 80} 14`).join(' ')} V320 H0 Z`

export function WaterFill({ text, level = 0.62, label }: { text: string; level?: number; label: string }) {
  const clip = `r3-wf-clip-${text}`
  const glyphs = { x: 320, y: 214, textAnchor: 'middle' as const, fontSize: 250, fontWeight: 800, letterSpacing: -12 }
  return (
    <svg role="img" aria-label={label} viewBox="0 0 640 240" className="r3-wf display block h-auto w-full max-w-[640px]">
      <defs>
        <clipPath id={clip}>
          <text {...glyphs}>{text}</text>
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {/* Empty glass: a tint strong enough to read the digits above the water. No outline on purpose: the
            font draws some digits (the 4) from overlapping shapes, and a stroke would trace every inner edge. */}
        <rect width="640" height="240" fill="#D3E6FA" />
        {/* Water: resting surface at (1 - level) of the height */}
        <g className="r3-wf-water" style={{ ['--wf-y' as string]: `${Math.round(240 * (1 - level))}px` }}>
          <path className="r3-wf-wave r3-wf-wave-back" d={WAVE} fill="#7FD3FF" transform="translate(0 -6)" />
          <path className="r3-wf-wave" d={WAVE} fill="#1E90FF" />
        </g>
      </g>
    </svg>
  )
}
