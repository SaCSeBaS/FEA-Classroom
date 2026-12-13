import PageHeader from '@/components/ui/PageHeader'
import { useI18n } from '@/features/i18n'

/**
 * STUB — Interactive labs (report §12): index of all labs at /labs, one lab at /labs/:labId.
 */
export default function LabsPage() {
  const { t } = useI18n()
  return <PageHeader title={t('nav.labs')} />
}
