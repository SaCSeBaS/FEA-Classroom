import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import { getModule, moduleLabel } from '@/content'
import type { LabId, Localized } from '@/content/types'
import type { CourseModuleId, ReferenceModuleId } from '@/content/verification'

/** Lab names as shown on this page; the lab pages own their full titles. */
const labNames: Record<LabId, Localized> = {
  'axial-bar': { es: 'Barra axial', en: 'Axial bar' },
  cantilever: { es: 'Viga en voladizo', en: 'Cantilever beam' },
  'spring-system': { es: 'Sistema de resortes', en: 'Spring system' },
  'truss-2d': { es: 'Reticulado plano', en: 'Plane truss' },
  'mesh-convergence': { es: 'Convergencia de malla', en: 'Mesh convergence' },
  'plate-hole': { es: 'Placa con agujero', en: 'Plate with a hole' },
  'boundary-conditions': { es: 'Condiciones de contorno', en: 'Boundary conditions' },
  'euler-buckling': { es: 'Pandeo de Euler', en: 'Euler buckling' },
  'thermal-1d': { es: 'Conducción 1D', en: '1D conduction' },
}

const pill =
  'inline-flex items-center gap-1.5 rounded-lg border border-ink-200 px-2.5 py-1.5 text-sm text-ink-700 transition-colors hover:border-accent-400 hover:text-accent-800 dark:border-ink-700 dark:text-ink-300 dark:hover:border-accent-600 dark:hover:text-accent-300'

/** Links from a verification item to the module that teaches it, a reference module and a lab. */
export function ModuleLinks({
  courseModule,
  referenceModule,
  lab,
}: {
  courseModule: CourseModuleId
  referenceModule?: ReferenceModuleId
  lab?: LabId
}) {
  const { t, L, lang } = useI18n()
  const course = getModule(courseModule)
  const reference = referenceModule ? getModule(referenceModule) : undefined

  return (
    <div className="flex flex-wrap items-center gap-2">
      {course && (
        <Link to={`/learn/${course.id}`} className={pill}>
          <Icon name="book" size={15} className="shrink-0" />
          <span>
            <span className="text-ink-500 dark:text-ink-400">{t('verif.b.module')}: </span>
            {moduleLabel(course, lang)} · {L(course.title)}
          </span>
        </Link>
      )}
      {reference && (
        <Link to={`/learn/${reference.id}`} className={pill}>
          <Icon name="library" size={15} className="shrink-0" />
          <span>
            <span className="text-ink-500 dark:text-ink-400">{t('verif.b.deepen')}: </span>
            {L(reference.title)}
          </span>
        </Link>
      )}
      {lab && (
        <Link to={`/labs/${lab}`} className={pill}>
          <Icon name="flask" size={15} className="shrink-0" />
          <span>
            <span className="text-ink-500 dark:text-ink-400">{t('verif.b.lab')}: </span>
            {L(labNames[lab])}
          </span>
        </Link>
      )}
    </div>
  )
}
