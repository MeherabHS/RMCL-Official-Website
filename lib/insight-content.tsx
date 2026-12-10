/** Renders insight post bodies; the stored format lives in lib/insight-format.ts. */
import Link from 'next/link'
import Image from 'next/image'
import { CheckCircle2, FileDown } from 'lucide-react'
import { safeHref, type Block } from '@/lib/insight-format'

export { parseContent, serializeContent, safeHref, type Block, type BlockType } from '@/lib/insight-format'

// ── Rendering ─────────────────────────────────────────────────────────────────

export function renderInline(text: string): React.ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={i} className="font-semibold text-slate-800">{part.slice(2, -2)}</strong>
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (link) {
      const href = safeHref(link[2])
      if (!href) return link[1]
      const cls = 'font-medium text-[#3A8DCC] underline decoration-[#AFCDEB] underline-offset-2 hover:decoration-[#3A8DCC]'
      return href.startsWith('/') || href.startsWith('#')
        ? <Link key={i} href={href} className={cls}>{link[1]}</Link>
        : <a key={i} href={href} className={cls} target="_blank" rel="noopener noreferrer">{link[1]}</a>
    }
    return part
  })
}

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 mb-5 mt-10 first:mt-0">
      <span className="h-5 w-1 rounded-full bg-[#35B7E8] shrink-0" />
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <div className="flex-1 h-px bg-[#D6E6F5]" />
    </div>
  )
}

export function renderBlocks(blocks: Block[]) {
  return blocks.map((block, idx) => {
    switch (block.type) {
      case 'h1':
        return <SectionHeading key={idx} title={block.text} />
      case 'h2':
        return <h3 key={idx} className="text-[15px] font-semibold text-slate-800 mt-6 mb-3">{renderInline(block.text)}</h3>
      case 'h3':
        return (
          <h4 key={idx} className="text-[13.5px] font-semibold text-[#3A8DCC] uppercase tracking-wide mt-5 mb-2">
            {renderInline(block.text)}
          </h4>
        )
      case 'p':
        return <p key={idx} className="text-[15.5px] text-slate-600 leading-[1.85] mb-4">{renderInline(block.text)}</p>
      case 'ul':
        return (
          <ul key={idx} className="space-y-2.5 mb-5">
            {block.items.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3.5 p-3.5 rounded-xl border border-[#D6E6F5] bg-white
                           hover:border-[#AFCDEB] hover:shadow-[0_4px_12px_rgba(93,169,233,0.08)] transition-all duration-200"
              >
                <span className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-[1px] bg-[#EEF6FD]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#2FA8D8]" />
                </span>
                <span className="text-[14px] text-slate-700 leading-[1.7]">{renderInline(item)}</span>
              </li>
            ))}
          </ul>
        )
      case 'ol':
        return (
          <ol key={idx} className="space-y-2.5 mb-5">
            {block.items.map((item, i) => (
              <li key={i} className="flex items-start gap-3.5 p-3.5 rounded-xl border border-[#D6E6F5] bg-[#F8FBFF]">
                <span className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold mt-[1px] bg-[#EAF6FD] text-[#2FA8D8]">
                  {i + 1}
                </span>
                <span className="text-[14px] text-slate-700 leading-[1.7]">{renderInline(item)}</span>
              </li>
            ))}
          </ol>
        )
      case 'blockquote':
        return (
          <div key={idx} className="rounded-2xl border border-[#D6E6F5] p-5 mb-5 bg-[#F4F9FF]">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase mb-2 text-[#5DA9E9]">Note</p>
            <p className="text-[14px] text-slate-600 leading-[1.75]">{renderInline(block.text)}</p>
          </div>
        )
      case 'hr':
        return <div key={idx} className="my-8 h-px bg-[#D6E6F5]" />
      case 'img': {
        if (!safeHref(block.src) || !block.src.startsWith('/')) return null
        return (
          <figure key={idx} className="my-8">
            {/* unoptimized: CMS uploads land in public/ after the build */}
            <Image
              src={block.src}
              alt={block.alt}
              width={1200}
              height={700}
              unoptimized
              className="w-full h-auto rounded-2xl border border-[#D6E6F5] bg-slate-50"
              sizes="(max-width: 768px) 100vw, 720px"
            />
            {block.alt && <figcaption className="mt-2.5 text-[13px] text-slate-500 leading-relaxed">{block.alt}</figcaption>}
          </figure>
        )
      }
      case 'file': {
        const href = safeHref(block.href)
        if (!href) return null
        return (
          <a
            key={idx}
            href={href}
            download
            className="group flex items-center gap-4 p-4 mb-5 rounded-xl border border-[#D6E6F5] bg-white
                       hover:border-[#AFCDEB] hover:shadow-[0_4px_12px_rgba(93,169,233,0.08)] transition-all duration-200"
          >
            <span className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-[#EEF6FD]">
              <FileDown className="h-5 w-5 text-[#3A8DCC]" />
            </span>
            <span className="flex-1 min-w-0">
              <span className="block text-[14px] font-semibold text-slate-800 group-hover:text-[#3A8DCC]">{block.label}</span>
              <span className="block text-[12px] text-slate-400">PDF document</span>
            </span>
          </a>
        )
      }
      case 'table': {
        const [head, ...body] = block.rows
        if (!head) return null
        return (
          <div key={idx} className="mb-6 overflow-x-auto rounded-xl border border-[#D6E6F5]">
            <table className="w-full text-left text-[14px]">
              <thead className="bg-[#F4F9FF]">
                <tr>
                  {head.map((c, i) => (
                    <th key={i} scope="col" className="px-4 py-3 font-semibold text-slate-800 border-b border-[#D6E6F5]">
                      {renderInline(c)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((r, ri) => (
                  <tr key={ri} className="border-b border-[#EEF3F9] last:border-0">
                    {head.map((_, ci) => (
                      <td key={ci} className="px-4 py-3 text-slate-600 align-top leading-relaxed">{renderInline(r[ci] ?? '')}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      }
    }
  })
}
