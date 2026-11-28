import { Link, NavLink, useLocation } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useI18n, langShort, otherLang } from '@/features/i18n'
import { useTheme } from '@/features/theme'
import { navItems } from './navItems'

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

        {/* Desktop nav */}
        <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label={t('nav.sections')}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive || pathname.startsWith(item.to)
                    ? 'bg-ink-100 text-ink-900 dark:bg-ink-800 dark:text-white'
                    : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900 dark:text-ink-400 dark:hover:bg-ink-800/60 dark:hover:text-ink-100',
                ].join(' ')
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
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
