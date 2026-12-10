/**
 * Works around a Windows-only bug in Next's static export (node_modules/next/dist/export/index.js): link-prefetch
 * files should be named `__next.<a>.<b>.__PAGE__.txt`, but on Windows the path separator is `\`, so Next writes
 * folders `__next.<a>/<b>/__PAGE__.txt` instead and the browser's prefetch requests 404. This renames them.
 * On Linux there are no such folders and it does nothing. Runs after `next build` (npm postbuild).
 */
import fs from 'node:fs'
import path from 'node:path'

const OUT = path.resolve('out')
let fixed = 0

function* filesUnder(dir, rel = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) yield* filesUnder(path.join(dir, e.name), [...rel, e.name])
    else yield [path.join(dir, e.name), [...rel, e.name]]
  }
}

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === '_next' || e.name === '_img') continue
    const full = path.join(dir, e.name)
    if (e.name.startsWith('__next.')) {
      for (const [file, rel] of filesUnder(full)) {
        fs.renameSync(file, path.join(dir, [e.name, ...rel].join('.')))
        fixed++
      }
      fs.rmSync(full, { recursive: true })
    } else walk(full)
  }
}

if (fs.existsSync(OUT)) walk(OUT)
console.log(`export segments: ${fixed} renamed`)
