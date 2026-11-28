import { useMemo } from 'react'
import katex from 'katex'

/**
 * Renders KaTeX to a static HTML string at render time.
 *
 * `katex.renderToString` is synchronous and fast (sub-millisecond for typical
 * course equations), and the output is deterministic — so memoising on the
 * source is enough, and there's no layout shift the way a post-mount
 * `katex.render` into a ref would cause.
 *
 * `throwOnError: false` means a typo in authored TeX renders in red rather than
 * blanking the whole lesson.
 */
function useKatex(tex: string, displayMode: boolean): string {
  return useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode,
        throwOnError: false,
        errorColor: '#dc2626',
        strict: false,
        trust: false,
        macros: {
          // Course-wide shorthands, so authored TeX stays readable.
          '\\dd': '\\mathrm{d}',
          '\\vec': '\\boldsymbol{#1}',
          '\\mat': '\\boldsymbol{#1}',
          '\\T': '^{\\mathsf{T}}',
          '\\pd': '\\frac{\\partial #1}{\\partial #2}',
          '\\avg': '\\langle #1 \\rangle',
        },
      })
    } catch {
      return tex
    }
  }, [tex, displayMode])
}

/** Inline math, used inside prose. */
export function InlineMath({ tex }: { tex: string }) {
  const html = useKatex(tex, false)
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

/** Display math — centred, on its own line, horizontally scrollable if wide. */
export function DisplayMath({ tex, className }: { tex: string; className?: string }) {
  const html = useKatex(tex, true)
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
}
