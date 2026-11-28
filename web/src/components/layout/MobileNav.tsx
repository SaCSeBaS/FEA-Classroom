import { useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { useI18n } from '@/features/i18n'
import { navItems } from './navItems'

interface Props {
  open: boolean
  onClose: () => void
}

export default function MobileNav({ open, onClose }: Props) {
  const { t } = useI18n()
  const { pathname } = useLocation()

  // Close on navigation.
  useEffect(() => {
    onClose()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  // Lock body scroll and wire Escape while the drawer is open.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  const extra = [
    { to: '/tutor', labelKey: 'nav.tutor' as const, icon: 'sparkles' as const },
    { to: '/settings', labelKey: 'nav.settings' as const, icon: 'settings' as const },
  ]

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <div
        className="absolute inset-0 animate-drift-in bg-ink-950/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="absolute inset-y-0 left-0 flex w-[min(20rem,85vw)] animate-slide-in flex-col border-r border-ink-200 bg-white dark:border-ink-800 dark:bg-ink-900"
        role="dialog"
        aria-modal="true"
        aria-label={t('nav.menu')}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-ink-200 px-4 dark:border-ink-800">
          <span className="text-sm font-semibold">{t('nav.menu')}</span>
          <button type="button" onClick={onClose} className="btn-ghost px-2" aria-label={t('nav.close')}>
            <Icon name="close" size={20} />
          </button>
        </div>

        <nav className="scrollbar-thin flex-1 overflow-y-auto p-3">
          <NavLink
            to="/"
            end
            className={({ isActive }) => itemClass(isActive)}
          >
            <Icon name="home" size={18} />
            {t('nav.home')}
          </NavLink>

          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => itemClass(isActive)}>
              <Icon name={item.icon} size={18} />
              {t(item.labelKey)}
            </NavLink>
          ))}

          <div className="my-3 border-t border-ink-200 dark:border-ink-800" />

          {extra.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => itemClass(isActive)}>
              <Icon name={item.icon} size={18} />
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}

function itemClass(isActive: boolean) {
  return [
    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
    isActive
      ? 'bg-accent-50 text-accent-800 dark:bg-accent-900/30 dark:text-accent-300'
      : 'text-ink-700 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800',
  ].join(' ')
}
