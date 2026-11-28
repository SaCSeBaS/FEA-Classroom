import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useI18n, langLabel } from '@/features/i18n'
import { navItems } from './navItems'

export default function Footer() {
  const { t, lang, setLang } = useI18n()

  return (
    <footer className="mt-16 border-t border-ink-200 bg-ink-50/60 dark:border-ink-800 dark:bg-ink-900/40">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-600 text-white dark:bg-accent-500 dark:text-ink-950">
                <Icon name="element" size={18} />
              </span>
              <span className="text-sm font-semibold">{t('app.title')}</span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-ink-600 dark:text-ink-400">{t('app.tagline')}</p>
            <p className="mt-4 flex items-center gap-2 text-xs text-ink-500 dark:text-ink-500">
              <Icon name="download" size={14} />
              {t('home.offlineReadyDesc')}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
              {t('nav.sections')}
            </h2>
            <ul className="mt-3 space-y-2">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-ink-600 transition-colors hover:text-accent-700 dark:text-ink-400 dark:hover:text-accent-400"
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
              {t('set.language')}
            </h2>
            <div className="mt-3 flex flex-col items-start gap-2">
              {(['es', 'en'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={[
                    'rounded-lg px-2.5 py-1 text-sm transition-colors',
                    l === lang
                      ? 'bg-accent-100 font-medium text-accent-800 dark:bg-accent-900/40 dark:text-accent-300'
                      : 'text-ink-600 hover:bg-ink-100 dark:text-ink-400 dark:hover:bg-ink-800',
                  ].join(' ')}
                >
                  {langLabel[l]}
                </button>
              ))}
            </div>

            <h2 className="mt-6 text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
              {t('nav.settings')}
            </h2>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  to="/settings"
                  className="text-sm text-ink-600 transition-colors hover:text-accent-700 dark:text-ink-400 dark:hover:text-accent-400"
                >
                  {t('set.title')}
                </Link>
              </li>
              <li>
                <Link
                  to="/tutor"
                  className="text-sm text-ink-600 transition-colors hover:text-accent-700 dark:text-ink-400 dark:hover:text-accent-400"
                >
                  {t('nav.tutor')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-ink-200 pt-6 dark:border-ink-800">
          <p className="text-xs text-ink-500 dark:text-ink-500">
            {lang === 'es'
              ? 'Material educativo. Verifica siempre los resultados de simulación contra teoría, ensayos o normas aplicables antes de usarlos en diseño real.'
              : 'Educational material. Always verify simulation results against theory, testing or applicable standards before relying on them in real design.'}
          </p>
        </div>
      </div>
    </footer>
  )
}
