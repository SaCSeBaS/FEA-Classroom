import { Fragment, useMemo, type ReactNode } from 'react'
import { parseInline } from '@/components/content/InlineText'
import { DisplayMath } from '@/components/content/Math'

/**
 * Renders the tutor's markdown replies.
 *
 * Deliberately small rather than pulling in a markdown library: the system
 * prompt constrains output to headings, lists, emphasis, links, fenced code and
 * LaTeX, and inline parsing is already shared with the course content renderer
 * — so a tutor answer and a lesson paragraph format identically.
 *
 * Written to tolerate *incomplete* input, because it re-renders on every
 * streamed token: an unterminated `$$` or fence simply renders as the text
 * received so far instead of swallowing the rest of the reply.
 */

type Node =
  | { kind: 'p'; lines: string[] }
  | { kind: 'h'; level: 2 | 3; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'math'; tex: string }
  | { kind: 'code'; lang?: string; code: string }
  | { kind: 'hr' }

function parseBlocks(src: string): Node[] {
  const lines = src.split('\n')
  const nodes: Node[] = []
  let i = 0

  const flushParagraph = (buf: string[]) => {
    if (buf.length) nodes.push({ kind: 'p', lines: [...buf] })
    buf.length = 0
  }

  const para: string[] = []

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    // --- fenced code ---
    if (trimmed.startsWith('```')) {
      flushParagraph(para)
      const lang = trimmed.slice(3).trim() || undefined
      const body: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        body.push(lines[i])
        i++
      }
      i++ // consume the closing fence (absent if still streaming — fine)
      nodes.push({ kind: 'code', lang, code: body.join('\n') })
      continue
    }

    // --- display math ---
    if (trimmed.startsWith('$$')) {
      flushParagraph(para)
      const single = trimmed.length > 4 && trimmed.endsWith('$$')
      if (single) {
        nodes.push({ kind: 'math', tex: trimmed.slice(2, -2).trim() })
        i++
        continue
      }
      const body: string[] = []
      const rest = trimmed.slice(2)
      if (rest) body.push(rest)
      i++
      while (i < lines.length && !lines[i].trim().endsWith('$$')) {
        body.push(lines[i])
        i++
      }
      if (i < lines.length) {
        const last = lines[i].trim()
        const head = last.slice(0, last.length - 2)
        if (head) body.push(head)
        i++
      }
      nodes.push({ kind: 'math', tex: body.join('\n').trim() })
      continue
    }

    // --- headings ---
    const heading = /^(#{2,4})\s+(.*)$/.exec(trimmed)
    if (heading) {
      flushParagraph(para)
      nodes.push({ kind: 'h', level: heading[1].length === 2 ? 2 : 3, text: heading[2] })
      i++
      continue
    }

    // --- horizontal rule ---
    if (/^(---+|\*\*\*+)$/.test(trimmed)) {
      flushParagraph(para)
      nodes.push({ kind: 'hr' })
      i++
      continue
    }

    // --- lists ---
    const bullet = /^[-*+]\s+(.*)$/.exec(trimmed)
    const numbered = /^\d+[.)]\s+(.*)$/.exec(trimmed)
    if (bullet || numbered) {
      flushParagraph(para)
      const ordered = Boolean(numbered)
      const items: string[] = []
      while (i < lines.length) {
        const t = lines[i].trim()
        const b = /^[-*+]\s+(.*)$/.exec(t)
        const n = /^\d+[.)]\s+(.*)$/.exec(t)
        if (ordered && n) items.push(n[1])
        else if (!ordered && b) items.push(b[1])
        else if (t && items.length && /^\s{2,}/.test(lines[i])) {
          // Continuation of the previous item.
          items[items.length - 1] += ` ${t}`
        } else break
        i++
      }
      nodes.push(ordered ? { kind: 'ol', items } : { kind: 'ul', items })
      continue
    }

    // --- blank line ends a paragraph ---
    if (!trimmed) {
      flushParagraph(para)
      i++
      continue
    }

    para.push(trimmed)
    i++
  }

  flushParagraph(para)
  return nodes
}

function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((node, i) => (
        <Fragment key={i}>{node}</Fragment>
      ))}
    </>
  )
}

export default function TutorMarkdown({ text }: { text: string }) {
  const nodes = useMemo(() => parseBlocks(text), [text])

  return (
    <div className="space-y-3 text-[15px] leading-7">
      {nodes.map((node, i) => (
        <NodeView key={i} node={node} />
      ))}
    </div>
  )
}

function NodeView({ node }: { node: Node }): ReactNode {
  switch (node.kind) {
    case 'p':
      return (
        <p className="text-pretty">
          <Inline text={node.lines.join(' ')} />
        </p>
      )
    case 'h':
      return node.level === 2 ? (
        <h3 className="pt-1 text-base font-semibold text-ink-900 dark:text-ink-50">
          <Inline text={node.text} />
        </h3>
      ) : (
        <h4 className="pt-1 text-sm font-semibold text-ink-900 dark:text-ink-50">
          <Inline text={node.text} />
        </h4>
      )
    case 'ul':
      return (
        <ul className="ml-5 list-disc space-y-1.5 marker:text-ink-400">
          {node.items.map((item, i) => (
            <li key={i} className="pl-1">
              <Inline text={item} />
            </li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol className="ml-5 list-decimal space-y-1.5 marker:text-ink-400">
          {node.items.map((item, i) => (
            <li key={i} className="pl-1">
              <Inline text={item} />
            </li>
          ))}
        </ol>
      )
    case 'math':
      return (
        <div className="scrollbar-thin overflow-x-auto rounded-lg border border-ink-200 bg-ink-50/70 px-3 py-2.5 dark:border-ink-700 dark:bg-ink-800/50">
          <DisplayMath tex={node.tex} />
        </div>
      )
    case 'code':
      return (
        <pre className="scrollbar-thin overflow-x-auto rounded-lg border border-ink-200 bg-ink-50 p-3 font-mono text-[12.5px] leading-6 dark:border-ink-700 dark:bg-ink-800/60">
          <code>{node.code}</code>
        </pre>
      )
    case 'hr':
      return <hr className="border-ink-200 dark:border-ink-700" />
  }
}
