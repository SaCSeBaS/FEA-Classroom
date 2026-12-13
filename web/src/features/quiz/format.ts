import type { Lang } from '@/content/types'
import type { ScoreRecord } from './results'

/**
 * Numbers in the course content use a decimal point in both languages, so
 * expected values do too (the input accepts either mark).
 */
export function formatNumber(x: number): string {
  return x.toLocaleString('en-US', { maximumSignificantDigits: 6, useGrouping: false })
}

export function formatScore(s: ScoreRecord): string {
  return `${s.score}/${s.total}`
}

export function percent(score: number, total: number): number {
  return total > 0 ? Math.round((score / total) * 100) : 0
}

export function formatDate(iso: string, lang: Lang): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString(lang === 'es' ? 'es-PE' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
