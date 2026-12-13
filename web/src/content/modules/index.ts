import type { Module } from '../types'
import { courseModules } from '../course'
import { foundations } from './01-foundations'
import { mechanics } from './02-mechanics'
import { formulation } from './03-formulation'
import { elements } from './04-elements'
import { meshing } from './05-meshing'
import { statics } from './06-statics'
import { dynamics } from './07-dynamics'
import { nonlinear } from './08-nonlinear'
import { buckling } from './09-buckling'
import { thermal } from './10-thermal'
import { fatigue } from './11-fatigue'
import { fluid } from './12-fluid'
import { validation } from './13-validation'

/**
 * The reference track: thirteen in-depth topic modules, in teaching order.
 *
 * `number` on each module must match its position here - the UI trusts this
 * array for ordering within the track.
 */
export const referenceModules: Module[] = [
  foundations,
  mechanics,
  formulation,
  elements,
  meshing,
  statics,
  dynamics,
  nonlinear,
  buckling,
  thermal,
  fatigue,
  fluid,
  validation,
]

export { courseModules }

/**
 * Every module, course track first. The flat lesson list that drives prev/next
 * (within a track), overall progress, search and the tutor's retrieval index is
 * derived from this.
 */
export const modules: Module[] = [...courseModules, ...referenceModules]
