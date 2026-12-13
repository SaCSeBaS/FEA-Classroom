import { useMemo } from 'react'
import { asIsoDate, createLocalStore, isRecord } from '@/lib/localStore'
import {
  essentialItemIds,
  milestoneItemIds,
  rubricCriteria,
  rubricTotal,
} from './evaluationContent'

/**
 * The end-of-course milestone checklist and the rubric self-assessment, kept
 * only in this browser. Unknown ids (an item removed since the data was saved)
 * are ignored when counting, so old data never breaks the page.
 */
export const MILESTONE_STORAGE_KEY = 'aula-fea:milestone'

export interface MilestoneData {
  v: 1
  /** Checked milestone item ids. */
  checked: string[]
  /** Rubric criterion id → self-assessed level 0–5. */
  rubric: Record<string, number>
  /** Last change (ISO). */
  updatedAt?: string
}

const EMPTY: MilestoneData = { v: 1, checked: [], rubric: {} }

export function parseMilestone(raw: unknown): MilestoneData {
  if (!isRecord(raw)) return EMPTY
  const checked = Array.isArray(raw.checked)
    ? [...new Set(raw.checked.filter((x): x is string => typeof x === 'string'))]
    : []
  const rubric: Record<string, number> = {}
  if (isRecord(raw.rubric)) {
    for (const [id, level] of Object.entries(raw.rubric)) {
      if (typeof level === 'number' && Number.isInteger(level) && level >= 0 && level <= 5) {
        rubric[id] = level
      }
    }
  }
  return { v: 1, checked, rubric, updatedAt: asIsoDate(raw.updatedAt) }
}

export const milestoneStore = createLocalStore<MilestoneData>(MILESTONE_STORAGE_KEY, parseMilestone, EMPTY)

const stamp = () => new Date().toISOString()

export function toggleMilestoneItem(id: string): void {
  milestoneStore.set((d) => ({
    ...d,
    checked: d.checked.includes(id) ? d.checked.filter((x) => x !== id) : [...d.checked, id],
    updatedAt: stamp(),
  }))
}

export function setRubricLevel(criterionId: string, level: number): void {
  milestoneStore.set((d) => ({ ...d, rubric: { ...d.rubric, [criterionId]: level }, updatedAt: stamp() }))
}

export function resetMilestoneChecklist(): void {
  milestoneStore.set((d) => ({ ...d, checked: [], updatedAt: stamp() }))
}

export function resetRubric(): void {
  milestoneStore.set((d) => ({ ...d, rubric: {}, updatedAt: stamp() }))
}

/** Forgets checklist and rubric self-assessment (Settings). */
export function clearMilestone(): void {
  milestoneStore.set(EMPTY)
}

export function useMilestone() {
  const data = milestoneStore.use()
  return useMemo(() => {
    const checked = new Set(data.checked)
    const done = milestoneItemIds.filter((id) => checked.has(id)).length
    const missingEssential = essentialItemIds.filter((id) => !checked.has(id))
    const rated = rubricCriteria.filter((c) => data.rubric[c.id] !== undefined).length
    return {
      data,
      isChecked: (id: string) => checked.has(id),
      done,
      total: milestoneItemIds.length,
      missingEssential,
      /** Every essential verification item is ticked. */
      technicalPass: missingEssential.length === 0,
      rubricLevel: (id: string): number | undefined => data.rubric[id],
      rubricRated: rated,
      rubricTotal: rubricTotal(data.rubric),
    }
  }, [data])
}
