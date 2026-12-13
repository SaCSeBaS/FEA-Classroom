import PageHeader from '@/components/ui/PageHeader'
import { useI18n } from '@/features/i18n'

/**
 * STUB — Verification (report §06, §08, §10): reference problems / benchmarks, deliberate-error cases, result-acceptance checklist.
 */
export default function VerificationPage() {
  const { t } = useI18n()
  return <PageHeader title={t('nav.verification')} />
}
