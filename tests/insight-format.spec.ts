import { test, expect } from '@playwright/test'
import { parseContent, serializeContent, safeHref, type Block } from '../lib/insight-format'

// Pure unit tests for the insight body format: no browser page needed.

test('every block type survives a save and reload unchanged', () => {
  const blocks: Block[] = [
    { type: 'h1', text: 'Key Findings' },
    { type: 'h2', text: 'Sub-heading' },
    { type: 'p', text: 'Text with **bold** and a [link](https://example.org) plus [contact](/contact).' },
    { type: 'ul', items: ['First', 'Second'] },
    { type: 'ol', items: ['One', 'Two'] },
    { type: 'img', src: '/uploads/1-ab.webp', alt: 'Enumerators in Cox’s Bazar' },
    { type: 'table', rows: [['Indicator', 'Baseline'], ['Coverage | urban', '42%']] },
    { type: 'file', href: '/uploads/2-cd.pdf', label: 'Download the full report' },
    { type: 'blockquote', text: 'A note' },
    { type: 'hr' },
  ]
  expect(parseContent(serializeContent(blocks))).toEqual(blocks)
})

test('older posts in the previous format still parse', () => {
  const legacy = '# Overview\nFirst line\nsecond line\n\n# Findings\n- a\n- b'
  expect(parseContent(legacy)).toEqual([
    { type: 'h1', text: 'Overview' },
    { type: 'p', text: 'First line second line' },
    { type: 'h1', text: 'Findings' },
    { type: 'ul', items: ['a', 'b'] },
  ])
})

test('a PDF link inside a sentence stays a paragraph, alone on a line it becomes a download', () => {
  expect(parseContent('See [the report](/uploads/r.pdf) here.')[0].type).toBe('p')
  expect(parseContent('[Report](/uploads/r.pdf)')[0]).toEqual({ type: 'file', label: 'Report', href: '/uploads/r.pdf' })
})

test('unsafe link targets are dropped', () => {
  expect(safeHref('javascript:alert(1)')).toBeNull()
  expect(safeHref('//evil.example/x')).toBeNull()
  expect(safeHref('data:text/html,x')).toBeNull()
  expect(safeHref('https://ok.org')).toBe('https://ok.org')
  expect(safeHref('/insights/x')).toBe('/insights/x')
})
