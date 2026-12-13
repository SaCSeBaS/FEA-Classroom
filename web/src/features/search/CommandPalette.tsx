import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon, { type IconName } from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import type { SearchDoc } from '@/content/types'
import { search, type SearchHit } from './index'

const typeIcon: Record<SearchDoc['type'], IconName> = {
  lesson: 'book',
  exercise: 'pencil-ruler',
  equation: 'sigma',
  glossary: 'list',
  resource: 'library',
  analysis: 'target',
  lab: 'flask',
  benchmark: 'shield-check',
}

const typeLabelKey = {
  lesson: 'search.type.lesson',
  exercise: 'search.type.exercise',
  equation: 'search.type.equation',
  glossary: 'search.type.glossary',
  resource: 'search.type.resource',
  analysis: 'search.type.analysis',
  lab: 'search.type.lab',
  benchmark: 'search.type.benchmark',
} as const

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, lang } = useI18n()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const hits: SearchHit[] = useMemo(() => (open ? search(lang, query, 24) : []), [open, query, lang])

  // Reset and focus each time the palette opens.
  useEffect(() => {
    if (!open) return
    setQuery('')
    setActive(0)
    const id = requestAnimationFrame(() => inputRef.current?.focus())
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      cancelAnimationFrame(id)
      document.body.style.overflow = prev
    }
  }, [open])

  useEffect(() => setActive(0), [query])

  // Keep the highlighted row in view when navigating with the keyboard.
  useEffect(() => {
    listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [active])

  if (!open) return null

  const go = (hit: SearchHit | undefined) => {
    if (!hit) return
    navigate(hit.href)
    onClose()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => (hits.length ? (i + 1) % hits.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => (hits.length ? (i - 1 + hits.length) % hits.length : 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      go(hits[active])
    }
  }

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 animate-drift-in bg-ink-950/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-4 top-[10vh] mx-auto max-w-xl animate-fade-in overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-2xl dark:border-ink-700 dark:bg-ink-900"
        role="dialog"
        aria-modal="true"
        aria-label={t('search.title')}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-ink-200 px-4 dark:border-ink-800">
          <Icon name="search" size={18} className="shrink-0 text-ink-400" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('action.searchPlaceholder')}
            className="h-14 w-full bg-transparent text-base text-ink-900 outline-none placeholder:text-ink-400 dark:text-ink-100"
            autoComplete="off"
            spellCheck={false}
            aria-label={t('action.search')}
          />
          <button
            type="button"
            onClick={onClose}
            className="btn-ghost shrink-0 px-2"
            aria-label={t('nav.close')}
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="scrollbar-thin max-h-[55vh] overflow-y-auto">
          {!query.trim() ? (
            <p className="px-4 py-8 text-center text-sm text-ink-500 dark:text-ink-400">
              {t('search.hint')}
            </p>
          ) : hits.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-ink-500 dark:text-ink-400">
              {t('search.noResults', { q: query })}
            </p>
          ) : (
            <ul ref={listRef} role="listbox" aria-label={t('search.title')}>
              {hits.map((hit, i) => (
                <li key={hit.id} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    onClick={() => go(hit)}
                    onMouseEnter={() => setActive(i)}
                    className={[
                      'flex w-full items-start gap-3 px-4 py-3 text-left transition-colors',
                      i === active ? 'bg-accent-50 dark:bg-accent-950/40' : '',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'mt-0.5 shrink-0',
                        i === active
                          ? 'text-accent-600 dark:text-accent-400'
                          : 'text-ink-400 dark:text-ink-500',
                      ].join(' ')}
                    >
                      <Icon name={typeIcon[hit.type]} size={17} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink-900 dark:text-ink-100">
                        {hit.title}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-ink-500 dark:text-ink-400">
                        {hit.context}
                      </span>
                    </span>
                    <span className="shrink-0 rounded-full bg-ink-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-ink-500 dark:bg-ink-800 dark:text-ink-400">
                      {t(typeLabelKey[hit.type])}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hidden items-center gap-4 border-t border-ink-200 px-4 py-2 text-[11px] text-ink-500 dark:border-ink-800 dark:text-ink-400 sm:flex">
          <span className="flex items-center gap-1">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            {t('search.navHint')}
          </span>
          <span className="flex items-center gap-1">
            <Kbd>↵</Kbd>
            {t('search.openHint')}
          </span>
          <span className="ml-auto flex items-center gap-1">
            <Kbd>esc</Kbd>
          </span>
        </div>
      </div>
    </div>
  )
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded border border-ink-300 px-1.5 py-0.5 font-mono text-[10px] dark:border-ink-700">
      {children}
    </kbd>
  )
}
