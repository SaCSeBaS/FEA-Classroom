import { useCallback, useMemo, useState } from 'react'

/** Parses what a student typed: accepts a decimal comma and exponents (2e5). Empty → NaN. */
export function parseInput(raw: string): number {
  const s = raw.trim().replace(/\s/g, '').replace(',', '.')
  if (s === '' || s === '-' || s === '+') return NaN
  // Number() accepts things like "0x10" and "Infinity"; keep to plain decimals.
  if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)) return NaN
  return Number(s)
}

function toRaw<K extends string>(v: Record<K, number>): Record<K, string> {
  const out = {} as Record<K, string>
  for (const k of Object.keys(v) as K[]) out[k] = String(v[k])
  return out
}

/**
 * Numeric lab inputs held as the raw strings the student typed (so "0," or
 * "2e" mid-edit isn't clobbered), parsed on every render. `preset` values from
 * a lesson override the defaults for known keys only.
 */
export function useLabInputs<K extends string>(defaults: Record<K, number>, preset?: Record<string, number>) {
  const initial = useMemo(() => {
    const v = { ...defaults }
    if (preset) {
      for (const k of Object.keys(defaults) as K[]) {
        const p = preset[k]
        if (typeof p === 'number' && Number.isFinite(p)) v[k] = p
      }
    }
    return v
    // Initial values are fixed for the life of the lab; reset returns to them.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const [raw, setRawState] = useState<Record<K, string>>(() => toRaw(initial))
  const num = useMemo(() => {
    const out = {} as Record<K, number>
    for (const k of Object.keys(raw) as K[]) out[k] = parseInput(raw[k])
    return out
  }, [raw])
  const set = useCallback((k: K, value: string) => setRawState((r) => ({ ...r, [k]: value })), [])
  const reset = useCallback(() => setRawState(toRaw(initial)), [initial])
  return { raw, num, set, reset, initial }
}
