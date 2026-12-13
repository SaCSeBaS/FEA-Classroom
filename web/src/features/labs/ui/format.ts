/** Number formatting for lab results: significant figures, SI-style grouping, true minus sign. */

const SUP: Record<string, string> = {
  '-': '⁻',
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
}

/** Narrow no-break space, the SI thousands separator. */
const GROUP = ' '

function group(intPart: string): string {
  return intPart.length > 3 ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, GROUP) : intPart
}

export function fmt(x: number, sig = 4, trim = false): string {
  if (Number.isNaN(x)) return '-'
  if (!Number.isFinite(x)) return x > 0 ? '∞' : '−∞'
  if (x === 0) return '0'
  const neg = x < 0
  const a = Math.abs(x)
  let out: string
  if (a >= 1e9 || a < 1e-3) {
    const [m0, e] = a.toExponential(sig - 1).split('e')
    const m = trim && m0.includes('.') ? m0.replace(/\.?0+$/, '') : m0
    out = `${m} × 10${String(Number(e)).split('').map((c) => SUP[c] ?? c).join('')}`
  } else if (a >= 10 ** sig) {
    out = group(String(Math.round(a)))
  } else {
    const s = a.toPrecision(sig)
    const [i, d0] = s.split('.')
    const d = trim && d0 ? d0.replace(/0+$/, '') : d0
    out = d ? `${group(i)}.${d}` : group(i)
  }
  return neg ? `−${out}` : out
}

/** Like `fmt`, without trailing zeros: for echoing inputs and labels (200 mm, not 200.0 mm). */
export function fmtTrim(x: number, sig = 4): string {
  return fmt(x, sig, true)
}

/** Integer formatting with grouping. */
export function fmtInt(x: number): string {
  return fmt(Math.round(x), 16)
}

/** Percentage with `sig` significant figures. */
export function fmtPct(fraction: number, sig = 3): string {
  return `${fmt(fraction * 100, sig)} %`
}

/** `fmt` for use inside KaTeX: thin spaces, ASCII minus, ×10^{n}. */
export function texNum(x: number, sig = 4): string {
  const s = fmt(x, sig, true)
  const m = s.match(/^(−?[\d. ]+) × 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/)
  const sup = '⁰¹²³⁴⁵⁶⁷⁸⁹'
  const plain = (v: string) => v.replace(/ /g, '\\,').replace('−', '-')
  if (m) {
    const exp = m[2].replace('⁻', '-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => String(sup.indexOf(c)))
    return `${plain(m[1])}\\times 10^{${exp}}`
  }
  return plain(s)
}
