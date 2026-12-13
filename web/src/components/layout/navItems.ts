import type { IconName } from '@/components/ui/Icon'
import type { UiKey } from '@/features/i18n/strings'

export interface NavItem {
  to: string
  labelKey: UiKey
  icon: IconName
  /**
   * `main`: always visible in the desktop header - the course route and the
   * places a student goes every session. `more`: grouped under the header's
   * "Más / More" menu (the look-up route). The mobile drawer lists both.
   */
  group: 'main' | 'more'
}

/** Primary sections, in the order they appear in the header and mobile drawer. */
export const navItems: NavItem[] = [
  { to: '/learn', labelKey: 'nav.learn', icon: 'book', group: 'main' },
  { to: '/labs', labelKey: 'nav.labs', icon: 'flask', group: 'main' },
  { to: '/verification', labelKey: 'nav.verification', icon: 'shield-check', group: 'main' },
  { to: '/evaluation', labelKey: 'nav.evaluation', icon: 'clipboard-check', group: 'main' },
  { to: '/exercises', labelKey: 'nav.exercises', icon: 'pencil-ruler', group: 'main' },
  { to: '/equations', labelKey: 'nav.equations', icon: 'sigma', group: 'more' },
  { to: '/library', labelKey: 'nav.library', icon: 'library', group: 'more' },
  { to: '/glossary', labelKey: 'nav.glossary', icon: 'list', group: 'more' },
  { to: '/analysis-types', labelKey: 'nav.analysis', icon: 'target', group: 'more' },
]

export const mainNavItems = navItems.filter((i) => i.group === 'main')
export const moreNavItems = navItems.filter((i) => i.group === 'more')

/** Whether `pathname` is inside the section `to` (exact or a sub-path, not a prefix of another word). */
export function isSectionActive(pathname: string, to: string): boolean {
  return pathname === to || pathname.startsWith(`${to}/`)
}
