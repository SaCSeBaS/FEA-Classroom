/**
 * Lab registry: the metadata in `meta.ts` plus the lab component. Components
 * are lazy, so a lesson only downloads the labs it embeds and search can
 * index `labRegistry` (or the lighter `labMeta`) cheaply.
 */
import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { LabId } from '@/content/types'
import { labMeta, type LabMeta } from './meta'
import type { LabProps } from './ui/LabFrame'

export type { LabMeta, LabKind } from './meta'
export { labMeta, getLabMeta, labHref } from './meta'

export interface LabEntry extends LabMeta {
  component: LazyExoticComponent<ComponentType<LabProps>>
}

const components: Record<LabId, LazyExoticComponent<ComponentType<LabProps>>> = {
  'axial-bar': lazy(() => import('./labs/AxialBarLab')),
  cantilever: lazy(() => import('./labs/CantileverLab')),
  'spring-system': lazy(() => import('./labs/SpringSystemLab')),
  'truss-2d': lazy(() => import('./labs/Truss2dLab')),
  'mesh-convergence': lazy(() => import('./labs/MeshConvergenceLab')),
  'plate-hole': lazy(() => import('./labs/PlateHoleLab')),
  'boundary-conditions': lazy(() => import('./labs/BoundaryConditionsLab')),
  'euler-buckling': lazy(() => import('./labs/EulerBucklingLab')),
  'thermal-1d': lazy(() => import('./labs/ThermalLab')),
}

export const labRegistry: LabEntry[] = labMeta.map((m) => ({ ...m, component: components[m.id] }))

export function getLab(id: string | undefined): LabEntry | undefined {
  return labRegistry.find((l) => l.id === id)
}
