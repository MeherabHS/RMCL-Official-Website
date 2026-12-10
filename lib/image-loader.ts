import sizes from './image-widths.json'

const WIDTHS = [...sizes.imageSizes, ...sizes.deviceSizes].sort((a, b) => a - b)

/**
 * next/image loader for the static export: points at the WebP copies scripts/build-images.mjs makes at build
 * time (public/_img/<path>-<width>.webp), so phones still get small files with no image server.
 * SVG, GIF, data: and remote URLs pass through unchanged.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!src.startsWith('/') || /\.(svg|gif)$/i.test(src)) return src
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1]
  return `/_img${src.replace(/\.[a-z0-9]+$/i, '')}-${w}.webp`
}
