import PageHeader from '@/components/ui/PageHeader'
import { useI18n } from '@/features/i18n'

/**
 * STUB — Assessment (report §13): module quizzes with scores, the end-of-course milestone checklist and its rubric.
 */
export default function EvaluationPage() {
  const { t } = useI18n()
  return <PageHeader title={t('nav.evaluation')} />
}
