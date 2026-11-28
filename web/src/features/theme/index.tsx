import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const STORAGE_KEY = 'aula-fea:theme'

/** `system` follows the OS; `light`/`dark` pin the choice. */
export type ThemePref = 'light' | 'dark' | 'system'

function readInitialPref(): ThemePref {
  if (typeof window === 'undefined') return 'system'
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    /* private mode */
  }
  return 'system'
}

function resolve(pref: ThemePref): 'light' | 'dark' {
  if (pref !== 'system') return pref
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

interface ThemeValue {
  pref: ThemePref
  /** What's actually on screen right now. */
  resolved: 'light' | 'dark'
  setPref: (pref: ThemePref) => void
  toggle: () => void
}

const ThemeContext = createContext<ThemeValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [pref, setPrefState] = useState<ThemePref>(readInitialPref)
  const [resolved, setResolved] = useState<'light' | 'dark'>(() => resolve(readInitialPref()))

  // Apply to <html> and persist. The inline script in index.html does this once
  // before first paint; this keeps it in sync afterwards.
  useEffect(() => {
    const next = resolve(pref)
    setResolved(next)
    document.documentElement.classList.toggle('dark', next === 'dark')
    try {
      if (pref === 'system') localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, pref)
    } catch {
      /* private mode */
    }
  }, [pref])

  // Track OS changes only while following the system.
  useEffect(() => {
    if (pref !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      const next = mq.matches ? 'dark' : 'light'
      setResolved(next)
      document.documentElement.classList.toggle('dark', next === 'dark')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [pref])

  const setPref = useCallback((next: ThemePref) => setPrefState(next), [])
  // Toggling pins the opposite of what's on screen — never bounces back to `system`.
  const toggle = useCallback(() => setPrefState(resolved === 'dark' ? 'light' : 'dark'), [resolved])

  const value = useMemo<ThemeValue>(
    () => ({ pref, resolved, setPref, toggle }),
    [pref, resolved, setPref, toggle],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>')
  return ctx
}
