import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '@/components/ui/PageHeader'
import InlineText from '@/components/content/InlineText'
import { useI18n, otherLang } from '@/features/i18n'
import { getGlossaryEntry, getModule, glossary, moduleLabel } from '@/content'
import ModuleOptions from '@/features/course/ModuleOptions'

export default function GlossaryPage() {
  const { t, L, lang } = useI18n()
  const [query, setQuery] = useState('')
  const [moduleId, setModuleId] = useState('')

  const other = otherLang(lang)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = [...glossary]
      .filter((g) => !moduleId || g.moduleId === moduleId)
      .sort((a, b) => a.term[lang].localeCompare(b.term[lang], lang))
    if (!q) return list
    return list.filter((g) =>
      // Match either language: students look terms up in whichever one they met it in.
      `${g.term.es} ${g.term.en} ${g.definition[lang]}`.toLowerCase().includes(q),
    )
  }, [query, lang, moduleId])

  return (
    <>
      <PageHeader title={t('glo.title')} subtitle={t('glo.subtitle')} />

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('glo.filterPlaceholder')}
            aria-label={t('glo.filterPlaceholder')}
            className="input"
          />
          <select
            value={moduleId}
            onChange={(e) => setModuleId(e.target.value)}
            className="select"
            aria-label={t('course.filter.module')}
          >
            <option value="">{t('ex.allModules')}</option>
            <ModuleOptions />
          </select>
        </div>

        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-ink-500 dark:text-ink-400">{t('glo.none')}</p>
        ) : (
          <dl className="mt-6 space-y-3">
            {filtered.map((g) => {
              const module = getModule(g.moduleId)
              return (
                <div key={g.id} id={g.id} className="card scroll-mt-24 p-4">
                  <dt className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-semibold text-ink-900 dark:text-ink-50">
                      <InlineText text={L(g.term)} />
                    </span>
                    <span className="text-sm italic text-ink-500 dark:text-ink-400">
                      <InlineText text={g.term[other]} />
                    </span>
                    {module && (
                      <Link
                        to={`/learn/${module.id}`}
                        className="ml-auto text-xs text-ink-500 transition-colors hover:text-accent-700 dark:text-ink-400 dark:hover:text-accent-400"
                        title={L(module.title)}
                      >
                        {moduleLabel(module, lang)}
                        <span className="sr-only"> · {L(module.title)}</span>
                      </Link>
                    )}
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-ink-700 dark:text-ink-300">
                    <InlineText text={L(g.definition)} />
                  </dd>

                  {g.see && g.see.length > 0 && (
                    <dd className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-ink-500 dark:text-ink-400">{t('glo.seeAlso')}:</span>
                      {g.see.map((id) => {
                        const ref = getGlossaryEntry(id)
                        return ref ? (
                          <a
                            key={id}
                            href={`#${id}`}
                            className="chip bg-ink-100 text-ink-600 transition-colors hover:text-accent-700 dark:bg-ink-800 dark:text-ink-400 dark:hover:text-accent-400"
                          >
                            {L(ref.term)}
                          </a>
                        ) : null
                      })}
                    </dd>
                  )}
                </div>
              )
            })}
          </dl>
        )}
      </div>
    </>
  )
}
