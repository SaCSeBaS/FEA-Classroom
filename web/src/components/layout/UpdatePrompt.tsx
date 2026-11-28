import { useRegisterSW } from 'virtual:pwa-register/react'
import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'

/**
 * Surfaces a new service-worker build. `registerType: 'autoUpdate'` installs the
 * new version in the background; this just invites the user to reload into it
 * instead of swapping content out from under them mid-lesson.
 */
export default function UpdatePrompt() {
  const { t } = useI18n()
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW()

  if (!needRefresh) return null

  return (
    <div className="pb-safe fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md animate-fade-in sm:inset-x-auto sm:right-4">
      <div className="card flex items-center gap-3 p-3 shadow-lg">
        <Icon name="refresh" size={18} className="shrink-0 text-accent-600 dark:text-accent-400" />
        <p className="flex-1 text-sm">{t('misc.updateAvailable')}</p>
        <button type="button" onClick={() => void updateServiceWorker(true)} className="btn-primary px-3 py-1.5">
          {t('misc.refresh')}
        </button>
        <button
          type="button"
          onClick={() => setNeedRefresh(false)}
          className="btn-ghost px-2"
          aria-label={t('action.dismiss')}
        >
          <Icon name="close" size={16} />
        </button>
      </div>
    </div>
  )
}
