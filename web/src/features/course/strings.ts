import type { Localized } from '@/content/types'

/**
 * UI strings — Course path UI: track labels, module pages, lesson hook/recap/deepen, video player, home.
 * Merged into the global `ui` table, so keys must be globally unique: prefix them
 * (e.g. `'course.title'`). Both languages are required.
 */
export const courseUi = {} satisfies Record<string, Localized>
