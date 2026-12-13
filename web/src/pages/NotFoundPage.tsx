import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'

export default function NotFoundPage() {
  const { t } = useI18n()
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-400">
        <Icon name="search" size={26} />
      </span>
      <h1 className="mt-5 text-xl font-semibold tracking-tight">{t('misc.notFound')}</h1>
      <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">{t('misc.notFoundDesc')}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">
          <Icon name="home" size={16} />
          {t('misc.goHome')}
        </Link>
        <Link to="/learn" className="btn-secondary">
          <Icon name="book" size={16} />
          {t('nav.learn')}
        </Link>
      </div>
    </div>
  )
}
