import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useI18n, langShort, otherLang } from '@/features/i18n'
import { useTheme } from '@/features/theme'
import { isSectionActive, mainNavItems, moreNavItems } from './navItems'

interface Props {
  onOpenNav: () => void
  onOpenSearch: () => void
}

export default function Header({ onOpenNav, onOpenSearch }: Props) {
  const { t, lang, setLang } = useI18n()
  const { resolved, toggle } = useTheme()
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-30 border-b border-ink-200 bg-white/85 backdrop-blur-md dark:border-ink-800 dark:bg-ink-950/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        {/* Mobile menu */}
        <button
          type="button"
          onClick={onOpenNav}
          className="btn-ghost -ml-2 px-2 lg:hidden"
          aria-label={t('nav.open')}
        >
          <Icon name="menu" size={22} />
        </button>

        {/* Brand */}
        <Link to="/" className="flex shrink-0 items-center gap-2.5 rounded-lg">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-600 text-white dark:bg-accent-500 dark:text-ink-950">
            <Icon name="element" size={20} />
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-sm font-semibold tracking-tight">{t('app.name')}</span>
            <span className="mt-0.5 text-[11px] text-ink-500 dark:text-ink-400">
              {lang === 'es' ? 'Elementos Finitos' : 'Finite Elements'}
            </span>
          </span>
        </Link>

        {/* Desktop nav: the main route stays visible, look-up pages go under "Más". */}
        <nav className="ml-2 hidden min-w-0 items-center gap-0.5 lg:flex xl:ml-4 xl:gap-1" aria-label={t('nav.sections')}>
          {mainNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => navLinkClass(isActive || isSectionActive(pathname, item.to))}
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
          <MoreMenu />
        </nav>

        <div className="ml-auto flex items-center gap-1">
          {/* Search */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="group flex items-center gap-2 rounded-lg border border-ink-300 px-2.5 py-1.5 text-sm text-ink-500 transition-colors hover:border-ink-400 hover:text-ink-700 dark:border-ink-700 dark:text-ink-400 dark:hover:border-ink-600 dark:hover:text-ink-200"
            aria-label={t('action.search')}
          >
            <Icon name="search" size={16} />
            <span className="hidden xl:inline">{t('action.search')}</span>
            <kbd className="hidden rounded border border-ink-300 px-1.5 py-0.5 font-mono text-[10px] text-ink-500 dark:border-ink-700 dark:text-ink-400 xl:inline">
              ⌘K
            </kbd>
          </button>

          {/* Language */}
          <button
            type="button"
            onClick={() => setLang(otherLang(lang))}
            className="btn-ghost gap-1.5 px-2.5"
            aria-label={t('misc.toggleLang')}
            title={t('misc.toggleLang')}
          >
            <Icon name="languages" size={18} />
            <span className="font-mono text-xs font-semibold">{langShort[lang]}</span>
          </button>

          {/* Theme */}
          <button
            type="button"
            onClick={toggle}
            className="btn-ghost px-2"
            aria-label={t('misc.toggleTheme')}
            title={t('misc.toggleTheme')}
          >
            <Icon name={resolved === 'dark' ? 'sun' : 'moon'} size={18} />
          </button>
        </div>
      </div>
    </header>
  )
}

function navLinkClass(active: boolean) {
  return [
    'whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors xl:px-3',
    active
      ? 'bg-ink-100 text-ink-900 dark:bg-ink-800 dark:text-white'
      : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900 dark:text-ink-400 dark:hover:bg-ink-800/60 dark:hover:text-ink-100',
  ].join(' ')
}

/**
 * "Más / More" disclosure: a button that shows a list of links (the WAI-ARIA
 * disclosure pattern, not an application menu, so links behave like links).
 * Escape closes it and returns focus to the button; so does clicking outside
 * or tabbing away. Arrow keys move between the links for convenience.
 */
function MoreMenu() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listId = useId()
  const active = moreNavItems.some((i) => isSectionActive(pathname, i.to))

  // Close on navigation.
  useEffect(() => setOpen(false), [pathname])

  // Close on outside click.
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  const links = () => Array.from(wrapRef.current?.querySelectorAll<HTMLAnchorElement>('[data-more-link]') ?? [])

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault()
      setOpen(false)
      buttonRef.current?.focus()
      return
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const items = links()
      if (!open) {
        if (e.key === 'ArrowDown' && e.target === buttonRef.current) {
          e.preventDefault()
          setOpen(true)
          requestAnimationFrame(() => links()[0]?.focus())
        }
        return
      }
      e.preventDefault()
      const i = items.indexOf(document.activeElement as HTMLAnchorElement)
      const next = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length
      items[i === -1 ? 0 : next]?.focus()
    }
  }

  return (
    <div
      ref={wrapRef}
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className={[navLinkClass(active), 'inline-flex items-center gap-1'].join(' ')}
      >
        {t('course.nav.more')}
        <span className="sr-only"> - {t('course.nav.moreLabel')}</span>
        <Icon
          name="chevron-down"
          size={15}
          className={['transition-transform', open ? 'rotate-180' : ''].join(' ')}
        />
      </button>

      <ul
        id={listId}
        hidden={!open}
        className="absolute right-0 top-full z-40 mt-2 w-60 rounded-xl border border-ink-200 bg-white p-1.5 shadow-lg dark:border-ink-800 dark:bg-ink-900"
      >
        {moreNavItems.map((item) => {
          const current = isSectionActive(pathname, item.to)
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                data-more-link=""
                aria-current={current ? 'page' : undefined}
                className={[
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  current
                    ? 'bg-accent-50 text-accent-800 dark:bg-accent-900/30 dark:text-accent-300'
                    : 'text-ink-700 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800',
                ].join(' ')}
              >
                <Icon name={item.icon} size={17} className="shrink-0 text-ink-400 dark:text-ink-500" />
                {t(item.labelKey)}
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
