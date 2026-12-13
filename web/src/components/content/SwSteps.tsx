import { useId, useState, useSyncExternalStore } from 'react'
import InlineText from './InlineText'
import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import type { Lang, Localized, SwStep, SwStepsBlock, SwTier } from '@/content/types'

/**
 * A SOLIDWORKS procedure with three reader-side selectors:
 *
 *  - licence tier  - steps a tier can't run are dimmed and labelled; a block
 *                    the tier can't run at all collapses to one notice;
 *  - release year  - applies a step's documented `variants`;
 *  - interface language - renders the menu `path` as it reads in the Spanish
 *                    or English SOLIDWORKS UI, independent of the page language.
 *
 * The three choices are one preference shared by every block on the site:
 * a tiny external store, persisted to localStorage, kept in sync between
 * blocks on the page (and across tabs). SSR-safe: nothing touches `window`
 * unless it exists, and the server snapshot is the default.
 */

// ---------------------------------------------------------------------------
// Preference store
// ---------------------------------------------------------------------------

const SW_TIERS: readonly SwTier[] = ['xpress', 'standard', 'professional', 'premium']

/** Release years offered, newest first. */
const SW_YEARS: readonly number[] = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014]

interface SwPrefs {
  tier: SwTier
  year: number
  /** Interface language; `null` = follow the site language. */
  ui: Lang | null
}

const STORAGE_KEY = 'aula-fea:sw-prefs'
const DEFAULT_PREFS: SwPrefs = { tier: 'standard', year: SW_YEARS[0], ui: null }

let prefs: SwPrefs = DEFAULT_PREFS
let hydrated = false
const listeners = new Set<() => void>()

function parsePrefs(raw: string | null): SwPrefs {
  if (!raw) return DEFAULT_PREFS
  try {
    const p = JSON.parse(raw) as Partial<SwPrefs>
    return {
      tier: SW_TIERS.includes(p.tier as SwTier) ? (p.tier as SwTier) : DEFAULT_PREFS.tier,
      year: SW_YEARS.includes(p.year as number) ? (p.year as number) : DEFAULT_PREFS.year,
      ui: p.ui === 'es' || p.ui === 'en' ? p.ui : null,
    }
  } catch {
    return DEFAULT_PREFS
  }
}

function hydrate() {
  if (hydrated || typeof window === 'undefined') return
  hydrated = true
  try {
    prefs = parsePrefs(window.localStorage.getItem(STORAGE_KEY))
  } catch {
    /* private mode - keep the defaults */
  }
}

function emit() {
  for (const l of listeners) l()
}

function onStorage(e: StorageEvent) {
  if (e.key !== STORAGE_KEY) return
  prefs = parsePrefs(e.newValue)
  emit()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (listeners.size === 1 && typeof window !== 'undefined') window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0 && typeof window !== 'undefined') window.removeEventListener('storage', onStorage)
  }
}

function getSnapshot(): SwPrefs {
  hydrate()
  return prefs
}

function getServerSnapshot(): SwPrefs {
  return DEFAULT_PREFS
}

function setPrefs(patch: Partial<SwPrefs>) {
  prefs = { ...prefs, ...patch }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
  } catch {
    /* private mode - the choice still lasts for this page view */
  }
  emit()
}

function useSwPrefs(): [SwPrefs, (patch: Partial<SwPrefs>) => void] {
  return [useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot), setPrefs]
}

// ---------------------------------------------------------------------------
// Pure helpers
// ---------------------------------------------------------------------------

/** The variant that applies to `year`: the one with the smallest `until` ≥ year. */
function resolveStep(step: SwStep, year: number): { path?: Localized<string[]>; note?: Localized; variantUntil?: number } {
  const v = [...(step.variants ?? [])].sort((a, b) => a.until - b.until).find((x) => x.until >= year)
  if (!v) return { path: step.path, note: step.note }
  return { path: v.path ?? step.path, note: v.note ?? step.note, variantUntil: v.path ? v.until : undefined }
}

/** True when `allowed` is "this tier and everything above it". */
function isOpenEnded(allowed: SwTier[]): boolean {
  const idx = allowed.map((t) => SW_TIERS.indexOf(t)).sort((a, b) => a - b)
  return idx.length > 0 && idx[idx.length - 1] === SW_TIERS.length - 1 && idx.every((v, i) => i === 0 || v === idx[i - 1] + 1)
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const tierKey = {
  xpress: 'sw.tier.xpress',
  standard: 'sw.tier.standard',
  professional: 'sw.tier.professional',
  premium: 'sw.tier.premium',
} as const

const uiLangKey = { es: 'sw.uiLang.es', en: 'sw.uiLang.en' } as const

export default function SwSteps({ block }: { block: SwStepsBlock }) {
  const { L, t, lang } = useI18n()
  const [p, set] = useSwPrefs()
  const [peek, setPeek] = useState(false)
  const uid = useId()

  const uiLang: Lang = p.ui ?? lang
  const blockTiers = block.tiers ?? [...SW_TIERS]
  const blockAvailable = blockTiers.includes(p.tier)
  const hasVariants = block.steps.some((s) => (s.variants ?? []).length > 0)
  const tierName = t(tierKey[p.tier])

  const sortedTiers = [...blockTiers].sort((a, b) => SW_TIERS.indexOf(a) - SW_TIERS.indexOf(b))
  const unavailableMsg = isOpenEnded(sortedTiers)
    ? t('sw.needsOrHigher', { tier: t(tierKey[sortedTiers[0]]) })
    : t('sw.onlyFor', { tiers: sortedTiers.map((x) => t(tierKey[x])).join(t('sw.or')) })

  const titleId = `${uid}-title`
  const stepsId = `${uid}-steps`

  return (
    <section aria-labelledby={titleId} className="card overflow-hidden">
      <header className="flex items-start gap-3 border-b border-ink-200 px-4 py-3 dark:border-ink-800">
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent-50 text-accent-700 dark:bg-accent-950 dark:text-accent-300">
          <Icon name="cad" size={18} />
        </span>
        <h3 id={titleId} className="min-w-0 pt-1 font-semibold leading-snug text-ink-900 dark:text-ink-50">
          {block.title ? <InlineText text={L(block.title)} /> : t('sw.defaultTitle')}
        </h3>
      </header>

      {/* --- selectors --------------------------------------------------- */}
      <fieldset className="border-b border-ink-200 bg-ink-50/70 px-4 py-3 dark:border-ink-800 dark:bg-ink-900/40">
        <legend className="sr-only">{t('sw.setup')}</legend>
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,0.8fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <label htmlFor={`${uid}-tier`} className="mb-1 block text-xs font-medium text-ink-600 dark:text-ink-400">
              {t('sw.tier')}
            </label>
            <select
              id={`${uid}-tier`}
              className="select py-1.5"
              value={p.tier}
              onChange={(e) => set({ tier: e.target.value as SwTier })}
            >
              {SW_TIERS.map((x) => (
                <option key={x} value={x}>
                  {t(tierKey[x])}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label htmlFor={`${uid}-year`} className="mb-1 block text-xs font-medium text-ink-600 dark:text-ink-400">
              {t('sw.release')}
            </label>
            <select
              id={`${uid}-year`}
              className="select py-1.5"
              value={p.year}
              onChange={(e) => set({ year: Number(e.target.value) })}
              aria-describedby={hasVariants ? undefined : `${uid}-year-hint`}
            >
              {SW_YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            {!hasVariants && (
              <span id={`${uid}-year-hint`} className="sr-only">
                {t('sw.releaseNoDiff')}
              </span>
            )}
          </div>

          <div className="min-w-0" role="radiogroup" aria-labelledby={`${uid}-ui-label`} aria-describedby={`${uid}-ui-hint`}>
            <span id={`${uid}-ui-label`} className="mb-1 block text-xs font-medium text-ink-600 dark:text-ink-400">
              {t('sw.uiLang')}
            </span>
            <div className="inline-flex w-full rounded-lg border border-ink-300 bg-white p-0.5 dark:border-ink-700 dark:bg-ink-900">
              {(['es', 'en'] as const).map((x) => {
                const checked = uiLang === x
                return (
                  <label
                    key={x}
                    className={`relative flex min-h-[2rem] flex-1 cursor-pointer items-center justify-center rounded-md px-2 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent-500 ${
                      checked
                        ? 'bg-accent-600 text-white dark:bg-accent-500 dark:text-ink-950'
                        : 'text-ink-600 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${uid}-ui`}
                      value={x}
                      checked={checked}
                      onChange={() => set({ ui: x })}
                      className="sr-only"
                    />
                    <span aria-hidden="true" className="mr-1 font-mono text-[11px] opacity-80">
                      {x.toUpperCase()}
                    </span>
                    {t(uiLangKey[x])}
                  </label>
                )
              })}
            </div>
          </div>
        </div>

        <p id={`${uid}-ui-hint`} className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-500 dark:text-ink-400">
          <Icon name="languages" size={13} className="shrink-0" aria-hidden="true" />
          <span>{t('sw.uiLangHint')}</span>
          {p.ui !== null && p.ui !== lang && (
            <button type="button" className="link text-xs" onClick={() => set({ ui: null })}>
              {t('sw.uiLangFollowSite')}
            </button>
          )}
        </p>
      </fieldset>

      {/* --- body ------------------------------------------------------- */}
      <div className="px-4 py-4">
        {!blockAvailable && (
          <div
            role="status"
            className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-ink-800 dark:border-amber-700/60 dark:bg-amber-950/30 dark:text-ink-200"
          >
            <p className="flex items-start gap-2 font-medium">
              <Icon name="info" size={16} className="mt-0.5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
              <span>{unavailableMsg}</span>
            </p>
            <p className="mt-1 pl-6 text-ink-600 dark:text-ink-400">{t('sw.youSelected', { tier: tierName })}</p>
            <div className="mt-2 pl-6">
              <button
                type="button"
                className="btn-secondary px-3 py-1.5 text-xs"
                aria-expanded={peek}
                aria-controls={stepsId}
                onClick={() => setPeek((v) => !v)}
              >
                {peek ? t('sw.hideSteps') : t('sw.showAnyway')}
              </button>
            </div>
          </div>
        )}

        {(blockAvailable || peek) && (
          <ol id={stepsId} className={`space-y-0 ${blockAvailable ? '' : 'mt-4 opacity-70'}`}>
            {block.steps.map((step, i) => (
              <StepItem
                key={i}
                n={i + 1}
                last={i === block.steps.length - 1}
                step={step}
                tier={p.tier}
                tierName={tierName}
                year={p.year}
                uiLang={uiLang}
                // Inside a block the tier can't run, every step is "not this tier" already.
                blockAvailable={blockAvailable}
              />
            ))}
          </ol>
        )}

        <p className="mt-4 border-t border-ink-100 pt-3 text-xs text-ink-500 dark:border-ink-800 dark:text-ink-400">
          {t('sw.checkInstall')}
        </p>
      </div>
    </section>
  )
}

function StepItem({
  n,
  last,
  step,
  tier,
  tierName,
  year,
  uiLang,
  blockAvailable,
}: {
  n: number
  last: boolean
  step: SwStep
  tier: SwTier
  tierName: string
  year: number
  uiLang: Lang
  blockAvailable: boolean
}) {
  const { L, t } = useI18n()
  const { path, note, variantUntil } = resolveStep(step, year)
  const available = !blockAvailable || !step.tiers || step.tiers.includes(tier)

  return (
    <li className={`relative flex gap-3 pb-5 last:pb-0 sm:gap-4 ${available ? '' : 'opacity-60'}`}>
      {!last && (
        <span className="absolute bottom-1 left-[13px] top-8 w-px bg-ink-200 dark:bg-ink-700" aria-hidden="true" />
      )}
      <span
        className="relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-accent-300 bg-accent-50 font-mono text-xs font-semibold text-accent-800 dark:border-accent-700 dark:bg-accent-950 dark:text-accent-300"
        aria-hidden="true"
      >
        {n}
      </span>

      <div className="min-w-0 flex-1 space-y-2 pt-0.5">
        <h4 className="font-semibold leading-snug text-ink-900 dark:text-ink-50">
          <span className="sr-only">{n}. </span>
          <InlineText text={L(step.title)} />
        </h4>

        {!available && (
          <p className="chip bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-300">
            <Icon name="info" size={12} aria-hidden="true" />
            {t('sw.notInTier', { tier: tierName })}
          </p>
        )}

        {path && <MenuPath segments={path[uiLang]} uiLang={uiLang} />}
        {path && variantUntil !== undefined && (
          <p className="text-xs text-ink-500 dark:text-ink-400">{t('sw.variantFor', { year: variantUntil })}</p>
        )}

        {step.text && (
          <div className="text-pretty text-sm leading-6 text-ink-700 dark:text-ink-300">
            <InlineText text={L(step.text)} />
          </div>
        )}

        {note && (
          <p className="flex items-start gap-1.5 rounded-lg bg-ink-50 px-3 py-2 text-xs leading-5 text-ink-600 dark:bg-ink-800/50 dark:text-ink-300">
            <Icon name="lightbulb" size={13} className="mt-0.5 shrink-0 text-accent-600 dark:text-accent-400" aria-hidden="true" />
            <span className="min-w-0">
              <InlineText text={L(note)} />
            </span>
          </p>
        )}
      </div>
    </li>
  )
}

/** A menu path as keyboard-style chips: `Tools › Add-Ins`. */
function MenuPath({ segments, uiLang }: { segments: string[]; uiLang: Lang }) {
  const { t } = useI18n()
  const spoken = segments.join(t('sw.pathThen'))
  return (
    <p className="text-sm">
      <span className="sr-only">
        {t('sw.path', { lang: t(uiLangKey[uiLang]) })} <span lang={uiLang}>{spoken}</span>
      </span>
      <span aria-hidden="true" lang={uiLang} className="flex flex-wrap items-center gap-x-1 gap-y-1.5">
        {segments.map((seg, i) => (
          <span key={i} className="inline-flex min-w-0 items-center gap-1">
            {i > 0 && <span className="text-ink-400 dark:text-ink-500">›</span>}
            <kbd className="max-w-full whitespace-normal break-words rounded-md border border-ink-200 bg-ink-50 px-1.5 py-0.5 font-sans text-[13px] font-medium text-ink-800 dark:border-ink-800 dark:bg-ink-800/60 dark:text-ink-100">
              {seg}
            </kbd>
          </span>
        ))}
      </span>
    </p>
  )
}
