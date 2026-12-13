import type { Localized } from '@/content/types'

/**
 * UI strings — Interactive labs UI.
 * Merged into the global `ui` table, so keys must be globally unique: prefix them
 * (e.g. `'labs.title'`). Both languages are required.
 */
export const labsUi = {
  'labs.title': { es: 'Laboratorio virtual', en: 'Virtual lab' },
  'labs.subtitle': {
    es: 'Calculadoras analíticas y pequeños modelos de elementos finitos que se resuelven en tu navegador. Cambia los datos, mira las ecuaciones y comprueba cada resultado a mano.',
    en: 'Analytical calculators and small finite element models solved in your browser. Change the inputs, read the equations and check every result by hand.',
  },
  'labs.kicker': { es: 'Practica', en: 'Practise' },
  'labs.kind.analytical': { es: 'Calculadora analítica', en: 'Analytical calculator' },
  'labs.kind.fem': { es: 'Solución MEF real en tu navegador', en: 'Real FEM solve in your browser' },
  'labs.kind.analyticalShort': { es: 'Analítico', en: 'Analytical' },
  'labs.kind.femShort': { es: 'MEF real', en: 'Real FEM' },
  'labs.kindHelp.analytical': {
    es: 'Evalúa fórmulas cerradas de la teoría; no hay malla ni solver.',
    en: 'Evaluates closed-form theory; there is no mesh and no solver.',
  },
  'labs.kindHelp.fem': {
    es: 'Ensambla una matriz de rigidez y resuelve $K\\,u = F$ de verdad, con el mismo método que un programa comercial, solo que en pequeño.',
    en: 'Assembles a stiffness matrix and really solves $K\\,u = F$, by the same method as a commercial code, just small.',
  },
  'labs.filterAll': { es: 'Todos', en: 'All' },
  'labs.filterLabel': { es: 'Filtrar por módulo del curso', en: 'Filter by course module' },
  'labs.count': { es: '{n} laboratorios', en: '{n} labs' },
  'labs.open': { es: 'Abrir laboratorio', en: 'Open lab' },
  'labs.openFull': { es: 'Abrir en página completa', en: 'Open full page' },
  'labs.backToIndex': { es: 'Todos los laboratorios', en: 'All labs' },
  'labs.notFound': { es: 'Ese laboratorio no existe', en: 'That lab does not exist' },
  'labs.notFoundDesc': {
    es: 'Puede que el enlace esté mal escrito o que el laboratorio haya cambiado de nombre. Estos son los disponibles:',
    en: 'The link may be mistyped or the lab may have been renamed. These are the ones available:',
  },
  'labs.loading': { es: 'Cargando laboratorio…', en: 'Loading lab…' },
  'labs.inputs': { es: 'Datos de entrada', en: 'Inputs' },
  'labs.results': { es: 'Resultados', en: 'Results' },
  'labs.figure': { es: 'Esquema', en: 'Schematic' },
  'labs.theory': { es: 'Ecuaciones, hipótesis y fuentes', en: 'Equations, assumptions and sources' },
  'labs.equations': { es: 'Ecuaciones', en: 'Equations' },
  'labs.assumptions': { es: 'Hipótesis', en: 'Assumptions' },
  'labs.domain': { es: 'Dominio válido', en: 'Valid domain' },
  'labs.sources': { es: 'Fuentes', en: 'Sources' },
  'labs.verified': {
    es: 'Verificado con valores calculados a mano de forma independiente (npm run check:labs) el {date}.',
    en: 'Verified against independent hand-calculated values (npm run check:labs) on {date}.',
  },
  'labs.more': { es: 'Más detalle', en: 'More detail' },
  'labs.reset': { es: 'Restablecer', en: 'Reset' },
  'labs.copyCsv': { es: 'Copiar CSV', en: 'Copy CSV' },
  'labs.downloadCsv': { es: 'Descargar CSV', en: 'Download CSV' },
  'labs.copied': { es: 'Datos copiados al portapapeles.', en: 'Data copied to the clipboard.' },
  'labs.copyFailed': {
    es: 'No se pudo copiar; usa «Descargar CSV».',
    en: 'Could not copy; use “Download CSV”.',
  },
  'labs.downloaded': { es: 'CSV descargado.', en: 'CSV downloaded.' },
  'labs.resetDone': { es: 'Valores restablecidos.', en: 'Values reset.' },
  'labs.fixInputs': {
    es: 'Corrige los datos marcados para ver resultados.',
    en: 'Fix the highlighted inputs to see results.',
  },
  'labs.error': { es: 'Error', en: 'Error' },
  'labs.warning': { es: 'Aviso', en: 'Warning' },
  'labs.info': { es: 'Nota', en: 'Note' },
  'labs.checks': { es: 'Comprobaciones y avisos', en: 'Checks and warnings' },
  'labs.noIssues': {
    es: 'Sin avisos: los datos están dentro del dominio de las fórmulas.',
    en: 'No warnings: the inputs are inside the formulas’ domain.',
  },
  'labs.notVerdict': {
    es: 'El laboratorio informa magnitudes y comprobaciones, no veredictos: no dice si un diseño es seguro.',
    en: 'The lab reports quantities and checks, not verdicts: it does not say whether a design is safe.',
  },
  'labs.slider': { es: '{label}: control deslizante', en: '{label}: slider' },
  'labs.quantity': { es: 'Magnitud', en: 'Quantity' },
  'labs.symbol': { es: 'Símbolo', en: 'Symbol' },
  'labs.value': { es: 'Valor', en: 'Value' },
  'labs.unit': { es: 'Unidad', en: 'Unit' },
  'labs.showTable': { es: 'Ver los datos del gráfico como tabla', en: 'Show the chart data as a table' },
  'labs.legend': { es: 'Leyenda', en: 'Legend' },
  'labs.scale': { es: 'Deformada amplificada ×{s}', en: 'Deformation magnified ×{s}' },
  'labs.notToScale': { es: 'Esquema, no a escala', en: 'Schematic, not to scale' },
  'labs.inLessons': { es: 'Módulos relacionados', en: 'Related modules' },
  'labs.reference': { es: 'Para profundizar', en: 'Go deeper' },
  'labs.csvSection': { es: 'Sección', en: 'Section' },
  'labs.csvInput': { es: 'entrada', en: 'input' },
  'labs.csvResult': { es: 'resultado', en: 'result' },
  'labs.csvIssue': { es: 'aviso', en: 'warning' },
} satisfies Record<string, Localized>
