import type { Localized } from '@/content/types'

/**
 * UI strings — Verification page: benchmarks, deliberate-error cases, acceptance checklist.
 * Merged into the global `ui` table, so keys must be globally unique: prefix them
 * (e.g. `'verification.title'`). Both languages are required.
 */
export const verificationUi = {} satisfies Record<string, Localized>
