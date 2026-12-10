/**
 * Makes the resized WebP copies lib/image-loader.ts points at: every JPEG/PNG/WebP under public/ at each
 * width in lib/image-widths.json, into public/_img/ (git-ignored). Runs before `next build` (npm prebuild).
 * Skips files already up to date, so rebuilds only redo new or changed images. Never upscales.
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const PUBLIC = path.resolve('public')
const OUT = path.join(PUBLIC, '_img')
const sizes = JSON.parse(fs.readFileSync('lib/image-widths.json', 'utf8'))
const WIDTHS = [...sizes.imageSizes, ...sizes.deviceSizes]

function* images(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (p !== OUT) yield* images(p)
    } else if (/\.(jpe?g|png|webp)$/i.test(e.name)) yield p
  }
}

let made = 0
let kept = 0
for (const file of images(PUBLIC)) {
  const rel = path.relative(PUBLIC, file).replace(/\.[a-z0-9]+$/i, '')
  const srcTime = fs.statSync(file).mtimeMs
  for (const w of WIDTHS) {
    const out = path.join(OUT, `${rel}-${w}.webp`)
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= srcTime) {
      kept++
      continue
    }
    fs.mkdirSync(path.dirname(out), { recursive: true })
    await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out)
    made++
  }
}
console.log(`images: ${made} made, ${kept} up to date`)
