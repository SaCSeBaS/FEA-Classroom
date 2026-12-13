import { useSyncExternalStore } from 'react'

/**
 * A tiny localStorage-backed store with no provider: components subscribe via
 * `useSyncExternalStore`, so it can be used from a lesson, the evaluation page
 * and settings without mounting anything at the app root.
 *
 * - SSR-safe: on the server (and in `check:render`) the snapshot is `empty`
 *   and nothing touches `window` or `localStorage`.
 * - Robust: unreadable or malformed data goes through `parse`, which must
 *   return a valid value (falling back to `empty`) and never throw.
 * - Synced across tabs through the `storage` event.
 */
export interface LocalStore<T> {
  get: () => T
  set: (next: T | ((prev: T) => T)) => void
  subscribe: (listener: () => void) => () => void
  /** React hook returning the current value. */
  use: () => T
}

export function createLocalStore<T>(
  key: string,
  parse: (raw: unknown) => T,
  empty: T,
): LocalStore<T> {
  let cache: T | undefined
  const listeners = new Set<() => void>()

  const load = (): T => {
    if (typeof window === 'undefined') return empty
    try {
      const raw = window.localStorage.getItem(key)
      if (!raw) return empty
      return parse(JSON.parse(raw))
    } catch {
      // Corrupt JSON, private mode, a parse function that hit something odd.
      return empty
    }
  }

  const get = (): T => {
    if (typeof window === 'undefined') return empty
    if (cache === undefined) cache = load()
    return cache
  }

  const emit = () => listeners.forEach((l) => l())

  const set: LocalStore<T>['set'] = (next) => {
    const value = typeof next === 'function' ? (next as (prev: T) => T)(get()) : next
    cache = value
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(key, JSON.stringify(value))
      } catch {
        /* quota or private mode: keep working in memory */
      }
    }
    emit()
  }

  const onStorage = (e: StorageEvent) => {
    if (e.key !== null && e.key !== key) return
    cache = load()
    emit()
  }

  const subscribe = (listener: () => void) => {
    listeners.add(listener)
    if (listeners.size === 1 && typeof window !== 'undefined') {
      window.addEventListener('storage', onStorage)
    }
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0 && typeof window !== 'undefined') {
        window.removeEventListener('storage', onStorage)
      }
    }
  }

  const getServerSnapshot = () => empty

  return {
    get,
    set,
    subscribe,
    use: () => useSyncExternalStore(subscribe, get, getServerSnapshot),
  }
}

// ---------------------------------------------------------------------------
// Small validators for `parse` functions
// ---------------------------------------------------------------------------

export function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

export function asString(v: unknown): string | undefined {
  return typeof v === 'string' ? v : undefined
}

export function asFiniteNumber(v: unknown): number | undefined {
  return typeof v === 'number' && Number.isFinite(v) ? v : undefined
}

/** An ISO timestamp that actually parses as a date. */
export function asIsoDate(v: unknown): string | undefined {
  return typeof v === 'string' && !Number.isNaN(Date.parse(v)) ? v : undefined
}
