import type { LabId } from '@/content/types'

/**
 * STUB — replaced by the labs branch. Renders the interactive lab `lab` inline
 * in a lesson. Must stay SSR-safe (`check:render` renders every lesson in Node).
 */
export default function LabBlock({ lab }: { lab: LabId; preset?: Record<string, number>; caption?: string }) {
  return <div className="card p-4 text-sm">lab: {lab}</div>
}
