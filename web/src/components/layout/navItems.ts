import type { IconName } from '@/components/ui/Icon'
import type { UiKey } from '@/features/i18n/strings'

export interface NavItem {
  to: string
  labelKey: UiKey
  icon: IconName
}

/** Primary sections, in the order they appear in the header and mobile drawer. */
export const navItems: NavItem[] = [
  { to: '/learn', labelKey: 'nav.learn', icon: 'book' },
  { to: '/labs', labelKey: 'nav.labs', icon: 'flask' },
  { to: '/verification', labelKey: 'nav.verification', icon: 'shield-check' },
  { to: '/evaluation', labelKey: 'nav.evaluation', icon: 'clipboard-check' },
  { to: '/analysis-types', labelKey: 'nav.analysis', icon: 'target' },
  { to: '/exercises', labelKey: 'nav.exercises', icon: 'pencil-ruler' },
  { to: '/equations', labelKey: 'nav.equations', icon: 'sigma' },
  { to: '/library', labelKey: 'nav.library', icon: 'library' },
  { to: '/glossary', labelKey: 'nav.glossary', icon: 'list' },
]
