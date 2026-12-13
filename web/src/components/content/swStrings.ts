import type { Localized } from '@/content/types'

/**
 * UI strings — SOLIDWORKS steps block: tier / release / interface-language selectors.
 * Merged into the global `ui` table, so keys must be globally unique: prefix them
 * (e.g. `'sw.title'`). Both languages are required.
 */
export const swUi = {} satisfies Record<string, Localized>
