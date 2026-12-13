import { useState } from 'react'
import Icon, { type IconName } from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import { slugify } from '@/lib/slugify'
import type { Block, CalloutTone, MathBlock, VarDef } from '@/content/types'
import { DisplayMath, InlineMath } from './Math'
import InlineText, { stripInline } from './InlineText'
import Diagram from '@/components/diagrams/Diagram'
import StepList from './StepList'
import VideoEmbed from './VideoEmbed'
import SwSteps from './SwSteps'
import LabBlock from '@/features/labs/LabBlock'
import QuizBlock from '@/features/quiz/QuizBlock'

export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </>
  )
}

function BlockView({ block }: { block: Block }) {
  const { L, t } = useI18n()

  switch (block.kind) {
    case 'p':
      return (
        <p className="text-pretty leading-7 text-ink-700 dark:text-ink-300">
          <InlineText text={L(block.text)} />
        </p>
      )

    case 'h': {
      const level = block.level ?? 2
      const text = L(block.text)
      // Slug from the raw string so anchors stay stable, but render through the
      // inline parser so a heading may legitimately carry math - "El Jacobiano
      // $J$", say - instead of printing the delimiters.
      const id = slugify(stripInline(text))
      const className =
        level === 2
          ? 'scroll-mt-24 pt-4 text-xl font-semibold tracking-tight text-ink-900 dark:text-ink-50 sm:text-2xl'
          : 'scroll-mt-24 pt-2 text-lg font-semibold tracking-tight text-ink-900 dark:text-ink-50'
      return level === 2 ? (
        <h2 id={id} className={className}>
          <InlineText text={text} />
        </h2>
      ) : (
        <h3 id={id} className={className}>
          <InlineText text={text} />
        </h3>
      )
    }

    case 'math':
      return <MathBlockView block={block} />

    case 'list':
      return block.ordered ? (
        <ol className="ml-5 list-decimal space-y-2 text-ink-700 marker:text-ink-400 dark:text-ink-300 dark:marker:text-ink-500">
          {block.items.map((item, i) => (
            <li key={i} className="pl-1.5 leading-7">
              <InlineText text={L(item)} />
            </li>
          ))}
        </ol>
      ) : (
        <ul className="ml-5 list-disc space-y-2 text-ink-700 marker:text-ink-400 dark:text-ink-300 dark:marker:text-ink-500">
          {block.items.map((item, i) => (
            <li key={i} className="pl-1.5 leading-7">
              <InlineText text={L(item)} />
            </li>
          ))}
        </ul>
      )

    case 'table':
      return (
        <figure>
          {/* Wide tables scroll inside their own box - the page body never does. */}
          <div className="scrollbar-thin overflow-x-auto rounded-xl border border-ink-200 dark:border-ink-800">
            <table className="w-full min-w-[32rem] border-collapse text-sm">
              <thead>
                <tr className="bg-ink-50 dark:bg-ink-800/60">
                  {block.head.map((h, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="border-b border-ink-200 px-4 py-2.5 text-left font-semibold text-ink-900 dark:border-ink-700 dark:text-ink-100"
                    >
                      <InlineText text={L(h)} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, r) => (
                  <tr
                    key={r}
                    className="border-b border-ink-100 last:border-0 dark:border-ink-800/70"
                  >
                    {row.map((cell, c) => (
                      <td key={c} className="px-4 py-2.5 align-top text-ink-700 dark:text-ink-300">
                        <InlineText text={L(cell)} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <figcaption className="mt-2 text-sm text-ink-500 dark:text-ink-400">
              <InlineText text={L(block.caption)} />
            </figcaption>
          )}
        </figure>
      )

    case 'callout': {
      const style = calloutStyles[block.tone]
      return (
        <aside className={`rounded-xl border-l-4 p-4 ${style.wrap}`}>
          <div className={`flex items-center gap-2 text-sm font-semibold ${style.title}`}>
            <Icon name={style.icon} size={16} />
            {block.title ? <InlineText text={L(block.title)} /> : t(style.defaultTitleKey)}
          </div>
          <div className="mt-1.5 text-sm leading-6 text-ink-700 dark:text-ink-300">
            <InlineText text={L(block.text)} />
          </div>
        </aside>
      )
    }

    case 'figure':
      return (
        <figure className="my-2">
          <div className="overflow-hidden rounded-xl border border-ink-200 bg-white p-4 dark:border-ink-800 dark:bg-ink-900/60">
            <Diagram id={block.diagram} />
          </div>
          {block.caption && (
            <figcaption className="mt-2 text-sm text-ink-500 dark:text-ink-400">
              <InlineText text={L(block.caption)} />
            </figcaption>
          )}
        </figure>
      )

    case 'steps':
      return <StepList steps={block.steps} />

    case 'code':
      return (
        <figure>
          <div className="scrollbar-thin overflow-x-auto rounded-xl border border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-900">
            {block.lang && (
              <div className="border-b border-ink-200 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-500 dark:border-ink-800 dark:text-ink-400">
                {block.lang}
              </div>
            )}
            <pre className="p-4 font-mono text-[13px] leading-6 text-ink-800 dark:text-ink-200">
              <code>{block.code}</code>
            </pre>
          </div>
          {block.caption && (
            <figcaption className="mt-2 text-sm text-ink-500 dark:text-ink-400">
              <InlineText text={L(block.caption)} />
            </figcaption>
          )}
        </figure>
      )
    case 'video':
      return (
        <VideoEmbed video={block.video} caption={block.caption ? L(block.caption) : undefined} />
      )

    case 'lab':
      return (
        <LabBlock
          lab={block.lab}
          preset={block.preset}
          caption={block.caption ? L(block.caption) : undefined}
        />
      )

    case 'quiz':
      return <QuizBlock quizId={block.quiz} />

    case 'sw-steps':
      return <SwSteps block={block} />
  }
}

// ---------------------------------------------------------------------------

function MathBlockView({ block }: { block: MathBlock }) {
  const { L, t } = useI18n()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(block.tex)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard blocked - the TeX is still on screen to select by hand */
    }
  }

  return (
    <figure
      id={block.id}
      className="group scroll-mt-24 rounded-xl border border-ink-200 bg-ink-50/60 dark:border-ink-800 dark:bg-ink-900/50"
    >
      <div className="relative px-4 py-4">
        <DisplayMath tex={block.tex} />
        <button
          type="button"
          onClick={copy}
          title={t('eq.copyTex')}
          aria-label={t('eq.copyTex')}
          className="absolute right-2 top-2 rounded-lg p-1.5 text-ink-400 opacity-0 transition hover:bg-ink-200 hover:text-ink-700 focus-visible:opacity-100 group-hover:opacity-100 dark:hover:bg-ink-800 dark:hover:text-ink-200"
        >
          <Icon name={copied ? 'check' : 'copy'} size={15} />
        </button>
      </div>

      {block.caption && (
        <figcaption className="border-t border-ink-200 px-4 py-2.5 text-sm text-ink-600 dark:border-ink-800 dark:text-ink-400">
          <InlineText text={L(block.caption)} />
        </figcaption>
      )}

      {block.vars && block.vars.length > 0 && <VarTable vars={block.vars} />}
    </figure>
  )
}

function VarTable({ vars }: { vars: VarDef[] }) {
  const { L, t } = useI18n()
  return (
    <div className="scrollbar-thin overflow-x-auto border-t border-ink-200 dark:border-ink-800">
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{t('eq.symbols')}</caption>
        <tbody>
          {vars.map((v, i) => (
            <tr key={i} className="border-b border-ink-100 last:border-0 dark:border-ink-800/70">
              <th
                scope="row"
                className="w-px whitespace-nowrap px-4 py-2 text-left font-normal align-top"
              >
                <InlineMath tex={v.sym} />
              </th>
              <td className="px-2 py-2 align-top text-ink-700 dark:text-ink-300">
                <InlineText text={L(v.desc)} />
              </td>
              <td className="w-px whitespace-nowrap px-4 py-2 text-right align-top text-ink-500 dark:text-ink-400">
                {v.unit ? <InlineMath tex={v.unit} /> : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ---------------------------------------------------------------------------

const calloutStyles: Record<
  CalloutTone,
  { wrap: string; title: string; icon: IconName; defaultTitleKey: 'misc.note' | 'misc.tip' | 'misc.warning' | 'misc.key' }
> = {
  note: {
    wrap: 'border-l-ink-400 bg-ink-50 dark:border-l-ink-600 dark:bg-ink-900/60',
    title: 'text-ink-700 dark:text-ink-300',
    icon: 'info',
    defaultTitleKey: 'misc.note',
  },
  tip: {
    wrap: 'border-l-emerald-500 bg-emerald-50 dark:border-l-emerald-500 dark:bg-emerald-950/30',
    title: 'text-emerald-700 dark:text-emerald-400',
    icon: 'lightbulb',
    defaultTitleKey: 'misc.tip',
  },
  warning: {
    wrap: 'border-l-amber-500 bg-amber-50 dark:border-l-amber-500 dark:bg-amber-950/30',
    title: 'text-amber-700 dark:text-amber-400',
    icon: 'alert',
    defaultTitleKey: 'misc.warning',
  },
  key: {
    wrap: 'border-l-accent-500 bg-accent-50 dark:border-l-accent-500 dark:bg-accent-950/30',
    title: 'text-accent-700 dark:text-accent-300',
    icon: 'target',
    defaultTitleKey: 'misc.key',
  },
}

export { slugify } from '@/lib/slugify'
