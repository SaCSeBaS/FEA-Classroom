import { useEffect, useRef, useState } from 'react'
import InlineText from './InlineText'
import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import type { VideoRef } from '@/content/types'

/**
 * Click-to-load YouTube facade.
 *
 * Until the student presses play, the only request to Google is the lazy
 * thumbnail from i.ytimg.com: no player script, no cookies, no autoplaying
 * megabytes on a slow connection. Playing swaps in a privacy-enhanced
 * (youtube-nocookie.com) iframe with captions requested in the UI language.
 *
 * The `summary` ("what to watch for") is always rendered under the player, so
 * nothing in the lesson depends on actually being able to watch the video —
 * offline, on a metered plan, or with the video taken down.
 *
 * SSR-safe: `navigator` is only read inside the click handler and effects.
 */
export default function VideoEmbed({ video, caption }: { video: VideoRef; caption?: string }) {
  const { t, L, lang } = useI18n()
  const [mode, setMode] = useState<'facade' | 'player' | 'offline'>('facade')
  const [thumbFailed, setThumbFailed] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const retryRef = useRef<HTMLButtonElement>(null)

  const start = video.start != null && video.start > 0 ? Math.floor(video.start) : undefined
  const params = new URLSearchParams({
    autoplay: '1',
    rel: '0',
    cc_load_policy: '1',
    hl: lang,
    cc_lang_pref: lang,
  })
  if (start !== undefined) params.set('start', String(start))
  const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?${params.toString()}`
  const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}${start !== undefined ? `&t=${start}s` : ''}`
  const thumbUrl = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg`

  const play = () => {
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false
    setMode(offline ? 'offline' : 'player')
  }

  // The facade button disappears on click; hand focus to whatever replaced it
  // so keyboard and screen-reader users don't get dropped back to <body>.
  useEffect(() => {
    if (mode === 'player') iframeRef.current?.focus()
    if (mode === 'offline') retryRef.current?.focus()
  }, [mode])

  // Recover by itself when the connection comes back.
  useEffect(() => {
    if (mode !== 'offline') return
    const onOnline = () => setMode('facade')
    window.addEventListener('online', onOnline)
    return () => window.removeEventListener('online', onOnline)
  }, [mode])

  const otherLang = video.lang !== lang

  return (
    <figure className="card overflow-hidden">
      <div className="relative aspect-video w-full bg-ink-900">
        {mode === 'player' ? (
          <iframe
            ref={iframeRef}
            src={embedUrl}
            title={t('course.video.iframeTitle', { title: video.title })}
            className="absolute inset-0 h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : mode === 'offline' ? (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center text-ink-100"
            role="status"
          >
            <Icon name="wifi-off" size={28} className="text-ink-400" />
            <p className="max-w-sm text-pretty text-sm">{t('course.video.offline')}</p>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                ref={retryRef}
                type="button"
                onClick={play}
                className="btn border border-ink-500 text-ink-100 hover:bg-ink-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
              >
                <Icon name="refresh" size={15} />
                {t('course.video.retry')}
              </button>
              <a
                href={watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-ink-500 text-ink-100 hover:bg-ink-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
              >
                {t('course.video.openOnYoutube')}
                <Icon name="external" size={14} />
                <span className="sr-only">{t('course.video.newTab')}</span>
              </a>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={play}
            className="group absolute inset-0 h-full w-full cursor-pointer focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-accent-400"
            aria-label={t('course.video.playLabel', { title: video.title })}
          >
            {!thumbFailed && (
              <img
                src={thumbUrl}
                alt=""
                loading="lazy"
                decoding="async"
                width={480}
                height={360}
                onError={() => setThumbFailed(true)}
                className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
              />
            )}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-ink-950/10 to-transparent"
            />
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent-600 text-white shadow-lg ring-4 ring-white/30 transition-transform group-hover:scale-105 dark:bg-accent-500 dark:text-ink-950 sm:h-20 sm:w-20"
            >
              <Icon name="play" size={30} className="translate-x-0.5" />
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-3 rounded-md bg-ink-950/75 px-2 py-1 text-xs font-medium text-white"
            >
              {t('course.video.play')}
            </span>
          </button>
        )}
      </div>

      <figcaption className="space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-300">
            <Icon name="video" size={13} />
            {t('course.video.thirdParty')} · {video.channel}
          </span>
          {otherLang && (
            <span className="chip border border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-700 dark:bg-sky-950/40 dark:text-sky-200">
              <Icon name="languages" size={13} />
              {t(video.lang === 'en' ? 'course.video.langOther.en' : 'course.video.langOther.es')}
            </span>
          )}
        </div>

        <p className="text-pretty font-medium leading-snug text-ink-900 dark:text-ink-50" lang={video.lang}>
          {video.title}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-500 dark:text-ink-400">
          <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
            {t('course.video.openOnYoutube')}
            <Icon name="external" size={12} />
            <span className="sr-only">{t('course.video.newTab')}</span>
          </a>
          {mode === 'facade' && <span>{t('course.video.privacy')}</span>}
        </div>

        <div className="rounded-lg border border-ink-200 bg-ink-50/70 p-3.5 dark:border-ink-800 dark:bg-ink-950/40">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-400">
            <Icon name="target" size={14} />
            {t('course.video.watchFor')}
          </p>
          <p className="mt-1.5 text-pretty text-sm leading-6 text-ink-700 dark:text-ink-300">
            <InlineText text={L(video.summary)} />
          </p>
        </div>

        {caption && (
          <p className="text-pretty text-sm text-ink-600 dark:text-ink-400">
            <InlineText text={caption} />
          </p>
        )}
      </figcaption>
    </figure>
  )
}
