import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import { useInstall } from './index'

/**
 * The install offer.
 *
 * Having called `preventDefault()` on `beforeinstallprompt` to control the
 * timing, the app owes the user this. On iOS, where no prompt API exists, it
 * shows the manual Share → Add to Home Screen route instead.
 */
export default function InstallBanner() {
  const { t, lang } = useI18n()
  const { showBanner, canInstall, isIos, install, dismissBanner } = useInstall()

  if (!showBanner) return null

  return (
    <div className="pb-safe fixed inset-x-3 bottom-3 z-30 mx-auto max-w-lg animate-fade-in sm:inset-x-auto sm:left-4 sm:right-auto">
      <div className="card flex items-start gap-3 p-4 shadow-xl ring-1 ring-ink-900/5 dark:ring-white/10">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-600 text-white dark:bg-accent-500 dark:text-ink-950">
          <Icon name="element" size={22} />
        </span>

        <div className="min-w-0 flex-1">
          <p className="font-semibold leading-snug">
            {lang === 'es' ? 'Instala el aula' : 'Install the classroom'}
          </p>
          <p className="mt-1 text-sm text-ink-600 dark:text-ink-400">
            {isIos && !canInstall ? t('set.installIos') : t('home.offlineReadyDesc')}
          </p>

          {canInstall && (
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => void install()} className="btn-primary px-4 py-2">
                <Icon name="download" size={16} />
                {t('action.install')}
              </button>
              <button type="button" onClick={dismissBanner} className="btn-ghost px-3 py-2">
                {lang === 'es' ? 'Ahora no' : 'Not now'}
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={dismissBanner}
          className="btn-ghost -mr-1 -mt-1 shrink-0 px-2"
          aria-label={t('action.dismiss')}
        >
          <Icon name="close" size={17} />
        </button>
      </div>
    </div>
  )
}
