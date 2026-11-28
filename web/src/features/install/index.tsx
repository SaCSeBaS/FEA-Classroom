import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

/**
 * Install support, held at app level.
 *
 * `beforeinstallprompt` fires **once**, early in page load. Listening for it
 * from inside a page component is a trap: if that page isn't mounted at the
 * moment it fires, the event is gone for good and the app can never offer
 * installation. Chrome removed its automatic mini-infobar in version 76, so
 * when the app fails to capture the event there is no install affordance left
 * anywhere — which is exactly what happened here.
 *
 * So the listener is registered at the root, before any route renders, and the
 * captured event is shared with everything that needs it.
 */

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

const DISMISS_KEY = 'aula-fea:install-dismissed'
/** Re-offer after this long, so one dismissal isn't permanent. */
const DISMISS_DAYS = 21

function wasRecentlyDismissed(): boolean {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY))
    if (!at) return false
    return Date.now() - at < DISMISS_DAYS * 24 * 60 * 60 * 1000
  } catch {
    return false
  }
}

function detectInstalled(): boolean {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    // iOS reports standalone on navigator rather than via a media query.
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  )
}

function detectIos(): boolean {
  if (typeof navigator === 'undefined') return false
  return /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent)
}

interface InstallValue {
  /** Chrome handed us a prompt we can fire. */
  canInstall: boolean
  /** Already running as an installed app. */
  installed: boolean
  /** iOS Safari: no prompt exists, installation is manual. */
  isIos: boolean
  /** Whether the banner should currently be on screen. */
  showBanner: boolean
  install: () => Promise<void>
  dismissBanner: () => void
}

const InstallContext = createContext<InstallValue | null>(null)

export function InstallProvider({ children }: { children: ReactNode }) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(detectInstalled)
  const [dismissed, setDismissed] = useState(wasRecentlyDismissed)
  const isIos = useMemo(detectIos, [])

  useEffect(() => {
    const onPrompt = (e: Event) => {
      // Preventing the default is what lets us choose when to ask. Having done
      // so, showing our own UI is no longer optional.
      e.preventDefault()
      setDeferred(e as BeforeInstallPromptEvent)
    }
    const onInstalled = () => {
      setInstalled(true)
      setDeferred(null)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)

    // Catches the case where the app is launched from the home screen in a tab
    // that was already open.
    const mq = window.matchMedia('(display-mode: standalone)')
    const onDisplayChange = () => setInstalled(mq.matches)
    mq.addEventListener('change', onDisplayChange)

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
      mq.removeEventListener('change', onDisplayChange)
    }
  }, [])

  const install = useCallback(async () => {
    if (!deferred) return
    await deferred.prompt()
    const { outcome } = await deferred.userChoice
    if (outcome === 'accepted') setInstalled(true)
    // The event is single-use; Chrome will fire a fresh one if still eligible.
    setDeferred(null)
  }, [deferred])

  const dismissBanner = useCallback(() => {
    setDismissed(true)
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()))
    } catch {
      /* private mode — dismissal just won't persist */
    }
  }, [])

  const value = useMemo<InstallValue>(() => {
    const canInstall = Boolean(deferred)
    return {
      canInstall,
      installed,
      isIos,
      // iOS gets the banner too, because there it is the *only* way a student
      // would ever learn the app can be installed.
      showBanner: !installed && !dismissed && (canInstall || isIos),
      install,
      dismissBanner,
    }
  }, [deferred, installed, dismissed, isIos, install, dismissBanner])

  return <InstallContext.Provider value={value}>{children}</InstallContext.Provider>
}

export function useInstall(): InstallValue {
  const ctx = useContext(InstallContext)
  if (!ctx) throw new Error('useInstall must be used inside <InstallProvider>')
  return ctx
}
