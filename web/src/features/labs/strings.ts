import type { Localized } from '@/content/types'

/**
 * UI strings — Interactive labs UI.
 * Merged into the global `ui` table, so keys must be globally unique: prefix them
 * (e.g. `'labs.title'`). Both languages are required.
 */
export const labsUi = {} satisfies Record<string, Localized>
