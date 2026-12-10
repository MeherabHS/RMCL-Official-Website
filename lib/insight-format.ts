/**
 * Insight post body format, shared by the public page and the admin editor's live preview,
 * so what an editor sees is exactly what the site renders.
 *
 * Stored as a small Markdown subset (backward compatible with older posts):
 *   # Section title        ## Sub-heading        ### Small label
 *   paragraph text with **bold** and [links](https://…)
 *   - bullet / 1. numbered     > note      ---  divider
 *   ![caption](/uploads/x.webp)               image
 *   [Download label](/uploads/x.pdf)          PDF download (link alone on its line)
 *   | a | b |  then  | --- | --- |  rows…    table (first row is the header)
 */
import { sanitizeContent } from './sanitize'

export type Block =
  | { type: 'h1' | 'h2' | 'h3' | 'p' | 'blockquote'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'hr' }
  | { type: 'img'; src: string; alt: string }
  | { type: 'file'; href: string; label: string }
  | { type: 'table'; rows: string[][] }

export type BlockType = Block['type']

const IMG_LINE = /^!\[([^\]]*)\]\(([^)\s]+)\)$/
const FILE_LINE = /^\[([^\]]+)\]\(([^)\s]+\.pdf)\)$/i
const TABLE_SEPARATOR = /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?$/

/** Site-relative paths, http(s) and mailto only; anything else (javascript:, data:, //host) is dropped. */
export function safeHref(url: string): string | null {
  return /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(url.trim()) ? url.trim() : null
}

function splitRow(line: string): string[] {
  const inner = line.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '')
  return inner.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'))
}

function startsBlock(t: string): boolean {
  return (
    /^#{1,3} /.test(t) ||
    t.startsWith('- ') ||
    t.startsWith('* ') ||
    /^\d+\.\s/.test(t) ||
    t.startsWith('> ') ||
    t.startsWith('|') ||
    t === '---' ||
    t === '***' ||
    t === '___' ||
    IMG_LINE.test(t) ||
    FILE_LINE.test(t)
  )
}

export function parseContent(raw: string): Block[] {
  const lines = sanitizeContent(raw ?? '').split('\n')
  const blocks: Block[] = []
  let i = 0

  while (i < lines.length) {
    const t = lines[i].trim()
    if (!t) { i++; continue }

    let m: RegExpMatchArray | null
    if (t.startsWith('### ')) { blocks.push({ type: 'h3', text: t.slice(4) }); i++; continue }
    if (t.startsWith('## ')) { blocks.push({ type: 'h2', text: t.slice(3) }); i++; continue }
    if (t.startsWith('# ')) { blocks.push({ type: 'h1', text: t.slice(2) }); i++; continue }
    if (t === '---' || t === '***' || t === '___') { blocks.push({ type: 'hr' }); i++; continue }
    if (t.startsWith('> ')) { blocks.push({ type: 'blockquote', text: t.slice(2) }); i++; continue }
    if ((m = t.match(IMG_LINE))) { blocks.push({ type: 'img', alt: m[1], src: m[2] }); i++; continue }
    if ((m = t.match(FILE_LINE))) { blocks.push({ type: 'file', label: m[1], href: m[2] }); i++; continue }

    if (t.startsWith('|')) {
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const row = lines[i].trim()
        if (!TABLE_SEPARATOR.test(row)) rows.push(splitRow(row))
        i++
      }
      blocks.push({ type: 'table', rows })
      continue
    }

    if (t.startsWith('- ') || t.startsWith('* ')) {
      const items: string[] = []
      while (i < lines.length && /^[-*] /.test(lines[i].trim())) items.push(lines[i++].trim().slice(2))
      blocks.push({ type: 'ul', items })
      continue
    }

    if (/^\d+\.\s/.test(t)) {
      const items: string[] = []
      let n: RegExpMatchArray | null
      while (i < lines.length && (n = lines[i].trim().match(/^\d+\.\s(.+)/))) { items.push(n[1]); i++ }
      blocks.push({ type: 'ol', items })
      continue
    }

    const para: string[] = []
    while (i < lines.length) {
      const p = lines[i].trim()
      if (!p) { i++; break }
      if (para.length && startsBlock(p)) break
      para.push(p)
      i++
    }
    blocks.push({ type: 'p', text: para.join(' ') })
  }

  return blocks
}

const oneLine = (s: string) => s.replace(/\s*\n\s*/g, ' ').trim()

export function serializeContent(blocks: Block[]): string {
  return blocks
    .map((b): string => {
      switch (b.type) {
        case 'h1': return `# ${oneLine(b.text)}`
        case 'h2': return `## ${oneLine(b.text)}`
        case 'h3': return `### ${oneLine(b.text)}`
        case 'p': return oneLine(b.text)
        case 'blockquote': return `> ${oneLine(b.text)}`
        case 'hr': return '---'
        case 'ul': return b.items.map(oneLine).filter(Boolean).map((x) => `- ${x}`).join('\n')
        case 'ol': return b.items.map(oneLine).filter(Boolean).map((x, i) => `${i + 1}. ${x}`).join('\n')
        case 'img': return b.src ? `![${oneLine(b.alt).replace(/[[\]]/g, '')}](${b.src})` : ''
        case 'file': return b.href ? `[${oneLine(b.label || 'Download PDF').replace(/[[\]]/g, '')}](${b.href})` : ''
        case 'table': {
          const rows = b.rows.filter((r) => r.some((c) => c.trim()))
          if (!rows.length) return ''
          const cols = Math.max(...rows.map((r) => r.length))
          const line = (r: string[]) =>
            `| ${Array.from({ length: cols }, (_, k) => oneLine(r[k] ?? '').replace(/\|/g, '\\|')).join(' | ')} |`
          return [line(rows[0]), `| ${Array(cols).fill('---').join(' | ')} |`, ...rows.slice(1).map(line)].join('\n')
        }
      }
    })
    .filter((s) => s.trim())
    .join('\n\n')
}
