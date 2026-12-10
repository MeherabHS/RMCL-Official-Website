/**
 * Content quality checks shared by the Overview dashboard and the admin lists.
 * Each issue says what is wrong in plain words; thresholds follow the SEO audit
 * (titles ≤ 60 chars, descriptions ≤ 160) and what the public pages need to look complete.
 */
export type Issue = { key: string; label: string; severity: 'high' | 'medium' | 'low' }

type Post = { title: string; summary: string; content: string; image: string; published: boolean }
type Tile = { title: string; description: string; image: string; published: boolean }
type Member = { name: string; bio: string; imageUrl: string; expertise: string; active: boolean }

const PLACEHOLDER_IMAGES = new Set(['', '/assets/img1.png', '/assets/im1.png'])
const words = (s: string) => s.replace(/[#*>|\-[\]()!]/g, ' ').split(/\s+/).filter(Boolean).length

export function insightIssues(p: Post): Issue[] {
  const out: Issue[] = []
  if (PLACEHOLDER_IMAGES.has(p.image)) out.push({ key: 'cover', label: 'No cover image', severity: 'high' })
  if (p.title.length > 60) out.push({ key: 'title', label: 'Title too long for Google (over 60)', severity: 'medium' })
  if (p.summary.length > 160) out.push({ key: 'summary-long', label: 'Summary over 160 characters', severity: 'medium' })
  if (p.summary.length < 70) out.push({ key: 'summary-short', label: 'Summary too short (under 70)', severity: 'low' })
  if (words(p.content) < 150) out.push({ key: 'thin', label: 'Thin content (under 150 words)', severity: 'medium' })
  if (!/^# /m.test(p.content)) out.push({ key: 'headings', label: 'No section headings', severity: 'low' })
  return out
}

export function tileIssues(t: Tile): Issue[] {
  const out: Issue[] = []
  if (PLACEHOLDER_IMAGES.has(t.image)) out.push({ key: 'image', label: 'No image', severity: 'high' })
  if (t.description.length < 120) out.push({ key: 'thin', label: 'Description under 120 characters', severity: 'medium' })
  if (t.title.length > 60) out.push({ key: 'title', label: 'Title over 60 characters', severity: 'low' })
  return out
}

export function memberIssues(m: Member): Issue[] {
  const out: Issue[] = []
  if (!m.imageUrl) out.push({ key: 'photo', label: 'No photo', severity: 'high' })
  if (m.bio.trim().length < 80) out.push({ key: 'bio', label: 'Bio missing or very short', severity: 'medium' })
  if (!m.expertise.trim()) out.push({ key: 'expertise', label: 'No expertise listed', severity: 'low' })
  return out
}

/** 0–100: share of checks passed across all visible items, weighting high issues more. */
export function healthScore(issueLists: Issue[][], checksPerItem: number[]): number {
  const weight = { high: 3, medium: 2, low: 1 }
  let possible = 0
  let lost = 0
  issueLists.forEach((issues, i) => {
    possible += checksPerItem[i] * 2
    lost += issues.reduce((n, x) => n + weight[x.severity], 0)
  })
  return possible ? Math.max(0, Math.round(100 * (1 - lost / possible))) : 100
}

export const CHECKS = { insight: 6, tile: 3, member: 3 }
