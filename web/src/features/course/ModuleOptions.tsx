import { courseModules, moduleLabel, referenceModules } from '@/content'
import { useI18n } from '@/features/i18n'

/**
 * `<option>`s for a module filter, grouped by track: the guided course first,
 * then the advanced reference. Labels are track-aware ("Módulo 3 · …",
 * "Referencia 3 · …"), so the two "3"s can't be confused.
 */
export default function ModuleOptions() {
  const { t, L, lang } = useI18n()
  return (
    <>
      <optgroup label={t('course.track.course')}>
        {courseModules.map((m) => (
          <option key={m.id} value={m.id}>
            {moduleLabel(m, lang)} · {L(m.title)}
          </option>
        ))}
      </optgroup>
      <optgroup label={t('course.track.reference')}>
        {referenceModules.map((m) => (
          <option key={m.id} value={m.id}>
            {moduleLabel(m, lang)} · {L(m.title)}
          </option>
        ))}
      </optgroup>
    </>
  )
}
