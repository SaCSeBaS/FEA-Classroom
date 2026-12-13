import type { Localized } from '@/content/types'

/**
 * UI strings - SOLIDWORKS steps block: tier / release / interface-language selectors.
 * Merged into the global `ui` table, so keys must be globally unique: prefix them
 * (e.g. `'sw.title'`). Both languages are required.
 */
export const swUi = {
  'sw.defaultTitle': { es: 'Procedimiento en SOLIDWORKS', en: 'SOLIDWORKS procedure' },
  'sw.setup': { es: 'Tu instalación de SOLIDWORKS', en: 'Your SOLIDWORKS setup' },
  'sw.setupHint': {
    es: 'Se recuerda en este dispositivo y se aplica a todos los procedimientos del aula.',
    en: 'Remembered on this device and applied to every procedure in the classroom.',
  },

  'sw.tier': { es: 'Licencia', en: 'Licence' },
  'sw.tier.xpress': { es: 'SimulationXpress', en: 'SimulationXpress' },
  'sw.tier.standard': { es: 'Simulation Standard', en: 'Simulation Standard' },
  'sw.tier.professional': { es: 'Simulation Professional', en: 'Simulation Professional' },
  'sw.tier.premium': { es: 'Simulation Premium', en: 'Simulation Premium' },

  'sw.release': { es: 'Versión (año)', en: 'Release (year)' },
  'sw.releaseNoDiff': {
    es: 'Sin diferencias documentadas entre versiones en estos pasos.',
    en: 'No documented differences between releases in these steps.',
  },

  'sw.uiLang': { es: 'Idioma de la interfaz', en: 'Interface language' },
  'sw.uiLang.es': { es: 'Español', en: 'Spanish' },
  'sw.uiLang.en': { es: 'Inglés', en: 'English' },
  'sw.uiLangHint': {
    es: 'Cambia los nombres de los menús de SOLIDWORKS, no el idioma de esta página.',
    en: 'Changes the SOLIDWORKS menu names, not the language of this page.',
  },
  'sw.uiLangFollowSite': { es: 'Usar el idioma de la página', en: 'Use the page language' },

  'sw.path': { es: 'Ruta en la interfaz ({lang}):', en: 'Interface path ({lang}):' },
  'sw.pathThen': { es: ', luego ', en: ', then ' },
  'sw.variantFor': { es: 'Ruta para SOLIDWORKS {year} o anterior', en: 'Path for SOLIDWORKS {year} or earlier' },

  'sw.notInTier': { es: 'No disponible en {tier}', en: 'Not available in {tier}' },
  'sw.needsOrHigher': {
    es: 'Este procedimiento necesita {tier} o superior.',
    en: 'This procedure needs {tier} or higher.',
  },
  'sw.onlyFor': { es: 'Este procedimiento es para {tiers}.', en: 'This procedure is for {tiers}.' },
  'sw.or': { es: ' o ', en: ' or ' },
  'sw.youSelected': {
    es: 'Elegiste {tier}. Cambia la licencia arriba o sigue el otro procedimiento de la lección.',
    en: 'You selected {tier}. Change the licence above or follow the lesson’s other procedure.',
  },
  'sw.showAnyway': { es: 'Ver los pasos de todos modos', en: 'Show the steps anyway' },
  'sw.hideSteps': { es: 'Ocultar los pasos', en: 'Hide the steps' },

  'sw.checkInstall': {
    es: 'Los nombres pueden variar con la versión y el service pack: compruébalos en tu propia instalación.',
    en: 'Names can vary with the release and service pack: check them in your own installation.',
  },
} satisfies Record<string, Localized>
