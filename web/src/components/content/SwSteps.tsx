import InlineText from './InlineText'
import { useI18n } from '@/features/i18n'
import type { SwStepsBlock } from '@/content/types'

/**
 * STUB — replaced by the first-simulation branch with tier / release /
 * interface-language selectors. Must stay SSR-safe (`check:render`).
 */
export default function SwSteps({ block }: { block: SwStepsBlock }) {
  const { L, lang } = useI18n()
  return (
    <ol className="card list-decimal space-y-2 p-4 pl-8 text-sm">
      {block.steps.map((s, i) => (
        <li key={i}>
          <InlineText text={L(s.title)} />
          {s.path && <code className="ml-2">{s.path[lang].join(' › ')}</code>}
        </li>
      ))}
    </ol>
  )
}
