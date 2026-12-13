import type { Module } from '../types'
import { intro } from './01-intro'
import { review } from './02-review'
import { discretization } from './03-discretization'
import { bar1d } from './04-bar-1d'
import { assembly } from './05-assembly'
import { firstSimulation } from './06-first-simulation'
import { idealization } from './07-idealization'
import { materialsLoads } from './08-materials-loads'

/**
 * The course track: the 8-module guided path (report §03, modules 1–8).
 * `number` on each module must match its position here.
 */
export const courseModules: Module[] = [
  intro, review, discretization, bar1d, assembly, firstSimulation, idealization, materialsLoads,
]
