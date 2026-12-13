import { useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import MobileNav from './MobileNav'
import CommandPalette from '@/features/search/CommandPalette'
import TutorPanel from '@/features/tutor/TutorPanel'
import TutorFab from '@/features/tutor/TutorFab'
import InstallBanner from '@/features/install/InstallBanner'
import UpdatePrompt from './UpdatePrompt'
import { useGlobalHotkeys } from '@/lib/useGlobalHotkeys'
import { useI18n } from '@/features/i18n'

export default function AppShell({ children }: { children: ReactNode }) {
  const [navOpen, setNavOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()
  const { t } = useI18n()

  useGlobalHotkeys({ onSearch: () => setSearchOpen(true) })

  // The tutor page fills the viewport so its composer can pin to the bottom;
  // a footer underneath would push the whole thing into a scroll.
  const showFooter = pathname !== '/tutor'

  return (
    <div className="flex min-h-full flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent-600 focus:px-4 focus:py-2 focus:text-white"
      >
        {t('course.nav.skip')}
      </a>

      <Header onOpenNav={() => setNavOpen(true)} onOpenSearch={() => setSearchOpen(true)} />
      <MobileNav open={navOpen} onClose={() => setNavOpen(false)} />

      <main id="main" className="flex-1 focus:outline-none" tabIndex={-1}>
        {children}
      </main>

      {showFooter && <Footer />}

      <TutorFab />
      <TutorPanel />
      <InstallBanner />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <UpdatePrompt />
    </div>
  )
}
