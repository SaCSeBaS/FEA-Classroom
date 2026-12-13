import type { ComponentType } from 'react'
import type { DiagramId } from '@/content/types'
import { foundationsDiagrams } from './foundations'
import { mechanicsDiagrams } from './mechanics'
import { formulationDiagrams } from './formulation'
import { elementsDiagrams } from './elements'
import { meshingDiagrams } from './meshing'
import { staticsDiagrams } from './statics'
import { dynamicsDiagrams } from './dynamics'
import { nonlinearDiagrams } from './nonlinear'
import { bucklingDiagrams } from './buckling'
import { thermalDiagrams } from './thermal'
import { fatigueDiagrams } from './fatigue'
import { fluidDiagrams } from './fluid'
import { validationDiagrams } from './validation'
import { courseADiagrams } from './course-a'
import { courseBDiagrams } from './course-b'
import { courseCDiagrams } from './course-c'
import { courseDDiagrams } from './course-d'

export type DiagramRegistry = Partial<Record<DiagramId, ComponentType>>

const registry: DiagramRegistry = {
  ...foundationsDiagrams,
  ...mechanicsDiagrams,
  ...formulationDiagrams,
  ...elementsDiagrams,
  ...meshingDiagrams,
  ...staticsDiagrams,
  ...dynamicsDiagrams,
  ...nonlinearDiagrams,
  ...bucklingDiagrams,
  ...thermalDiagrams,
  ...fatigueDiagrams,
  ...fluidDiagrams,
  ...validationDiagrams,
  ...courseADiagrams,
  ...courseBDiagrams,
  ...courseCDiagrams,
  ...courseDDiagrams,
}

/**
 * Renders a course figure by id. Unknown ids degrade to a quiet placeholder
 * rather than throwing, so a lesson referencing a not-yet-drawn figure still
 * reads end to end.
 */
export default function Diagram({ id }: { id: DiagramId }) {
  const Component = registry[id]
  if (!Component) {
    return (
      <div className="grid h-32 place-items-center rounded-lg border border-dashed border-ink-300 text-xs text-ink-400 dark:border-ink-700 dark:text-ink-600">
        {id}
      </div>
    )
  }
  return <Component />
}
