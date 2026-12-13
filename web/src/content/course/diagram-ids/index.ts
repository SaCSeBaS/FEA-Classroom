/**
 * Diagram ids for the course track, one union per authoring group so
 * branches never edit the same line. Each group adds its ids in its own file.
 */
import type { CourseADiagramId } from './a'
import type { CourseBDiagramId } from './b'
import type { CourseCDiagramId } from './c'
import type { CourseDDiagramId } from './d'

export type CourseDiagramId = CourseADiagramId | CourseBDiagramId | CourseCDiagramId | CourseDDiagramId
