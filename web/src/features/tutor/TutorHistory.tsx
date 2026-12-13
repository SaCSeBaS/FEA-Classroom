import Icon from '@/components/ui/Icon'
import type { Lang } from '@/content/types'
import { useI18n } from '@/features/i18n'
import { useTutorHistory } from './history'
import { useTutor } from './TutorProvider'

/** "14:32" for today, "12 dic" this year, "12 dic 2025" before that. */
function formatWhen(iso: string, lang: Lang): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const locale = lang === 'es' ? 'es-PE' : 'en-GB'
  const now = new Date()
  if (d.toDateString() === now.toDateString()) {
    return d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
  }
  return d.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'short',
    ...(d.getFullYear() === now.getFullYear() ? {} : { year: 'numeric' }),
  })
}

/**
 * The saved conversations, newest first. Picking one reopens it in the chat;
 * `onPick` lets the slide-over switch back to the chat view afterwards.
 */
export default function TutorHistory({ onPick }: { onPick?: () => void }) {
  const { t, lang } = useI18n()
  const { chats } = useTutorHistory()
  const { activeId, openChat, newChat, removeChat, streaming, messages } = useTutor()

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 px-3 pb-2 pt-3">
        <button
          type="button"
          onClick={() => {
            newChat()
            onPick?.()
          }}
          disabled={messages.length === 0 && !streaming}
          className="btn-secondary w-full justify-start px-3 py-2 text-sm"
        >
          <Icon name="plus" size={16} />
          {t('tutor.clearChat')}
        </button>
      </div>

      <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto px-3 pb-3">
        {chats.length === 0 ? (
          <p className="px-1 py-4 text-sm text-ink-500 dark:text-ink-400">{t('tutor.historyEmpty')}</p>
        ) : (
          <ul className="space-y-0.5" aria-label={t('tutor.history')}>
            {chats.map((c) => {
              const active = c.id === activeId
              return (
                <li key={c.id} className="group/row relative">
                  <button
                    type="button"
                    onClick={() => {
                      openChat(c.id)
                      onPick?.()
                    }}
                    aria-current={active ? 'true' : undefined}
                    className={`w-full rounded-lg py-2 pl-3 pr-10 text-left transition-colors ${
                      active
                        ? 'bg-accent-50 text-accent-800 dark:bg-accent-950 dark:text-accent-200'
                        : 'text-ink-700 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800'
                    }`}
                  >
                    <span className="block truncate text-sm font-medium">{c.title}</span>
                    <span className="mt-0.5 block text-xs text-ink-500 dark:text-ink-400">
                      {formatWhen(c.updatedAt, lang)}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeChat(c.id)}
                    className="absolute right-1 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-ink-400 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:opacity-100 dark:text-ink-500 dark:hover:bg-rose-950/40 dark:hover:text-rose-400 sm:opacity-0 sm:group-hover/row:opacity-100"
                    aria-label={`${t('tutor.deleteChat')}: ${c.title}`}
                    title={t('tutor.deleteChat')}
                  >
                    <Icon name="trash" size={15} />
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <p className="shrink-0 border-t border-ink-200 px-4 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 text-[11px] text-ink-400 dark:border-ink-800 dark:text-ink-500">
        {t('tutor.historyNote')}
      </p>
    </div>
  )
}
