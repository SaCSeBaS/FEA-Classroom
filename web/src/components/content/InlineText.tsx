import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { InlineMath } from './Math'

/**
 * Parses the deliberately tiny inline syntax used in authored prose:
 *
 *   $x^2$            inline math
 *   **bold**
 *   *italic*
 *   `code`
 *   [label](/learn/…)   internal link
 *   [label](https://…)  external link
 *
 * Math is matched first in the alternation so that `$...$` contents are never
 * re-parsed as emphasis — TeX is full of `*` and `_`.
 */
const TOKEN =
  /\$([^$]+?)\$|\*\*([^*]+?)\*\*|\*([^*]+?)\*|`([^`]+?)`|\[([^\]]+?)\]\(([^)]+?)\)/g

export function parseInline(text: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let key = 0

  // `TOKEN` is module-scoped and /g, so reset before each use.
  TOKEN.lastIndex = 0
  let m: RegExpExecArray | null

  while ((m = TOKEN.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index))

    const [, math, bold, italic, code, linkLabel, linkHref] = m

    if (math !== undefined) {
      out.push(<InlineMath key={key++} tex={math} />)
    } else if (bold !== undefined) {
      out.push(
        <strong key={key++} className="font-semibold text-ink-900 dark:text-ink-50">
          {bold}
        </strong>,
      )
    } else if (italic !== undefined) {
      out.push(<em key={key++}>{italic}</em>)
    } else if (code !== undefined) {
      out.push(
        <code
          key={key++}
          className="rounded bg-ink-100 px-1.5 py-0.5 font-mono text-[0.875em] text-ink-800 dark:bg-ink-800 dark:text-ink-200"
        >
          {code}
        </code>,
      )
    } else if (linkLabel !== undefined && linkHref !== undefined) {
      out.push(
        linkHref.startsWith('/') ? (
          <Link key={key++} to={linkHref} className="link">
            {linkLabel}
          </Link>
        ) : (
          <a
            key={key++}
            href={linkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            {linkLabel}
          </a>
        ),
      )
    }

    last = m.index + m[0].length
  }

  if (last < text.length) out.push(text.slice(last))
  return out
}

/** Renders a prose string with the inline syntax applied. */
export default function InlineText({ text }: { text: string }) {
  return <>{parseInline(text).map((node, i) => <Fragment key={i}>{node}</Fragment>)}</>
}

/** Strips the inline syntax down to plain text — used for search and RAG chunks. */
export function stripInline(text: string): string {
  return text
    .replace(/\$([^$]+?)\$/g, '$1')
    .replace(/\*\*([^*]+?)\*\*/g, '$1')
    .replace(/\*([^*]+?)\*/g, '$1')
    .replace(/`([^`]+?)`/g, '$1')
    .replace(/\[([^\]]+?)\]\([^)]+?\)/g, '$1')
}
