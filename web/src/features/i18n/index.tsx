import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Lang, Localized } from '@/content/types'
import { ui, type UiKey } from './strings'

const STORAGE_KEY = 'aula-fea:lang'

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es'
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'es') return stored
  } catch {
    /* private mode */
  }
  // Spanish is the course's primary language; English is the opt-in.
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es'
}

interface I18nValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  /** Look up a UI string, with optional `{placeholder}` substitution. */
  t: (key: UiKey, vars?: Record<string, string | number>) => string
  /** Resolve a `Localized` value from course content. */
  L: <T>(value: Localized<T>) => T
}

const I18nContext = createContext<I18nValue | null>(null)

/**
 * `initialLang` pins the starting language - for server-side rendering in the
 * check and review scripts, where there is no browser to read it from.
 */
export function I18nProvider({ children, initialLang }: { children: ReactNode; initialLang?: Lang }) {
  const [lang, setLangState] = useState<Lang>(() => initialLang ?? readInitialLang())

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* private mode */
    }
  }, [lang])

  const setLang = useCallback((next: Lang) => setLangState(next), [])
  const toggleLang = useCallback(() => setLangState((l) => (l === 'es' ? 'en' : 'es')), [])

  const t = useCallback(
    (key: UiKey, vars?: Record<string, string | number>) => {
      const entry = ui[key] as Localized | undefined
      let out = entry ? entry[lang] : key
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          out = out.replaceAll(`{${k}}`, String(v))
        }
      }
      return out
    },
    [lang],
  )

  // Cast is safe: `Localized<T>` is always keyed by both languages.
  const L = useCallback(<T,>(value: Localized<T>): T => value[lang], [lang]) as I18nValue['L']

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang, toggleLang, t, L }),
    [lang, setLang, toggleLang, t, L],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}

/** The language the user is *not* currently reading - for the toggle label. */
export function otherLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es'
}

export const langLabel: Record<Lang, string> = { es: 'Español', en: 'English' }
export const langShort: Record<Lang, string> = { es: 'ES', en: 'EN' }
