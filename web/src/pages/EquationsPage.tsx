import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import PageHeader from '@/components/ui/PageHeader'
import InlineText from '@/components/content/InlineText'
import { DisplayMath, InlineMath } from '@/components/content/Math'
import { useI18n } from '@/features/i18n'
import { equations, equationTags, modules } from '@/content'
import type { EquationEntry } from '@/content/types'

export default function EquationsPage() {
  const { t, L } = useI18n()
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('')
  const [moduleId, setModuleId] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return equations.filter((eq) => {
      if (tag && !eq.tags.includes(tag)) return false
      if (moduleId && eq.moduleId !== moduleId) return false
      if (!q) return true
      const haystack = [
        eq.name.es,
        eq.name.en,
        eq.tex,
        eq.caption?.es ?? '',
        eq.caption?.en ?? '',
        ...eq.tags,
        ...(eq.vars ?? []).flatMap((v) => [v.sym, v.desc.es, v.desc.en]),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [query, tag, moduleId])

  // Group by module so the formulary reads in course order.
  const grouped = useMemo(() => {
    const map = new Map<string, EquationEntry[]>()
    for (const eq of filtered) {
      const list = map.get(eq.moduleId)
      if (list) list.push(eq)
      else map.set(eq.moduleId, [eq])
    }
    return modules
      .filter((m) => map.has(m.id))
      .map((m) => ({ module: m, items: map.get(m.id) ?? [] }))
  }, [filtered])

  return (
    <>
      <PageHeader title={t('eq.title')} subtitle={t('eq.subtitle')}>
        <p className="mt-4 text-sm text-ink-500 dark:text-ink-400">
          {t('eq.count', { n: equations.length })}
        </p>
      </PageHeader>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* filters */}
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('eq.filterPlaceholder')}
            aria-label={t('eq.filterPlaceholder')}
            className="input"
          />
          <select
            value={moduleId}
            onChange={(e) => setModuleId(e.target.value)}
            className="select"
            aria-label={t('ex.allModules')}
          >
            <option value="">{t('ex.allModules')}</option>
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                {m.number}. {L(m.title)}
              </option>
            ))}
          </select>
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="select"
            aria-label={t('eq.allTags')}
          >
            <option value="">{t('eq.allTags')}</option>
            {equationTags.map((tg) => (
              <option key={tg} value={tg}>
                {tg}
              </option>
            ))}
          </select>
        </div>

        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-ink-500 dark:text-ink-400">{t('eq.none')}</p>
        ) : (
          <div className="mt-8 space-y-10">
            {grouped.map(({ module, items }) => (
              <section key={module.id}>
                <h2 className="flex items-center gap-2 border-b border-ink-200 pb-2 text-sm font-semibold uppercase tracking-wider text-ink-500 dark:border-ink-800 dark:text-ink-400">
                  <Icon name={module.icon} size={16} />
                  {t('learn.module')} {module.number} · {L(module.title)}
                </h2>
                <ul className="mt-4 space-y-4">
                  {items.map((eq) => (
                    <li key={eq.id}>
                      <EquationCard eq={eq} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

function EquationCard({ eq }: { eq: EquationEntry }) {
  const { t, L } = useI18n()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(eq.tex)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <article id={eq.id} className="card scroll-mt-24 overflow-hidden">
      <div className="flex items-start justify-between gap-3 border-b border-ink-200 px-4 py-3 dark:border-ink-800">
        <h3 className="text-pretty font-medium text-ink-900 dark:text-ink-50">
          <InlineText text={L(eq.name)} />
        </h3>
        <button
          type="button"
          onClick={copy}
          className="btn-ghost shrink-0 px-2 py-1 text-xs"
          title={t('eq.copyTex')}
        >
          <Icon name={copied ? 'check' : 'copy'} size={14} />
          <span className="hidden sm:inline">{copied ? t('action.copied') : 'LaTeX'}</span>
        </button>
      </div>

      <div className="px-4 py-5">
        <DisplayMath tex={eq.tex} />
      </div>

      {eq.caption && (
        <p className="border-t border-ink-200 px-4 py-3 text-sm text-ink-600 dark:border-ink-800 dark:text-ink-400">
          <InlineText text={L(eq.caption)} />
        </p>
      )}

      {eq.vars && eq.vars.length > 0 && (
        <div className="scrollbar-thin overflow-x-auto border-t border-ink-200 dark:border-ink-800">
          <table className="w-full border-collapse text-sm">
            <caption className="sr-only">{t('eq.symbols')}</caption>
            <tbody>
              {eq.vars.map((v, i) => (
                <tr key={i} className="border-b border-ink-100 last:border-0 dark:border-ink-800/70">
                  <th scope="row" className="w-px whitespace-nowrap px-4 py-2 text-left align-top font-normal">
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
      )}

      <div className="flex flex-wrap items-center gap-2 border-t border-ink-200 px-4 py-3 dark:border-ink-800">
        <Link
          to={eq.href}
          className="inline-flex items-center gap-1.5 text-xs text-accent-700 transition-colors hover:text-accent-800 dark:text-accent-400 dark:hover:text-accent-300"
        >
          <Icon name="book" size={13} />
          {t('eq.derivedIn')}: {L(eq.lessonTitle)}
        </Link>
        {eq.tags.length > 0 && (
          <span className="ml-auto flex flex-wrap gap-1.5">
            {eq.tags.map((tg) => (
              <span
                key={tg}
                className="chip bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-400"
              >
                {tg}
              </span>
            ))}
          </span>
        )}
      </div>
    </article>
  )
}
