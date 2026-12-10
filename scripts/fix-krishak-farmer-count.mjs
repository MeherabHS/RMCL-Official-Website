/**
 * One-off fix: the "Technology Advisory: … 22 million Farmer's Card Initiative" insight says 25 million
 * farmers in its summary and overview, but 22 million in its title. 22 million is correct (the sister
 * needs-assessment post says 22 million twice; public reporting gives 22 million IDs / 2.27 crore farmers).
 * See components/preview3/pages/insights/study-facts.ts.
 *
 * Changes exactly two phrases in that one post, in one transaction. Dry run by default.
 * Safe to run twice: if the phrases are already fixed it changes nothing.
 *
 *   node scripts/fix-krishak-farmer-count.mjs            # show what would change
 *   node scripts/fix-krishak-farmer-count.mjs --apply    # write it
 *
 * Pages cache database reads until an admin save clears them, so run this during a deploy before
 * `npm run build`, after `rm -rf .next/cache` (or open the post in /admin and press Save afterwards).
 */
import 'dotenv/config'
import pg from 'pg'

const SLUG = 'technology-advisory-develop-policy-and-guidelines-for-22-million-farmers-card-initiative'
const FIXES = {
  summary: ['a digital ecosystem for 25 million farmers', 'a digital ecosystem for about 22 million farmer families'],
  content: ['ecosystem for approximately 25 million farmer families', 'ecosystem for approximately 22 million farmer families'],
}
const apply = process.argv.includes('--apply')

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set (expected in .env).')
  process.exit(1)
}
const client = new pg.Client({ connectionString: process.env.DATABASE_URL })
await client.connect()
try {
  const { rows } = await client.query('SELECT id, summary, content FROM "InsightPost" WHERE slug = $1', [SLUG])
  if (rows.length !== 1) throw new Error(`Expected exactly one post with slug ${SLUG}, found ${rows.length}.`)
  const post = rows[0]
  const next = { ...post }
  let changes = 0
  for (const [field, [from, to]] of Object.entries(FIXES)) {
    const count = post[field].split(from).length - 1
    if (count === 0) {
      console.log(`${field}: phrase not found ${post[field].includes(to) ? '(already fixed)' : '(text differs: check it by hand)'}`)
      continue
    }
    next[field] = post[field].split(from).join(to)
    changes += count
    console.log(`${field}: ${count} × "${from}"\n        → "${to}"`)
  }
  if (changes === 0) {
    console.log('Nothing to change.')
  } else if (!apply) {
    console.log(`\nDry run: ${changes} change(s) found. Re-run with --apply to write them.`)
  } else {
    await client.query('BEGIN')
    // Only writes if the text is still what was read above
    const res = await client.query(
      'UPDATE "InsightPost" SET summary = $1, content = $2, "updatedAt" = NOW() WHERE id = $3 AND summary = $4 AND content = $5',
      [next.summary, next.content, post.id, post.summary, post.content],
    )
    if (res.rowCount !== 1) {
      await client.query('ROLLBACK')
      throw new Error('The post changed while the script ran; nothing written. Run it again.')
    }
    await client.query('COMMIT')
    console.log(`\nApplied ${changes} change(s). Now clear the page cache (see the note at the top of this file).`)
  }
} finally {
  await client.end()
}
