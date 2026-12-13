/** CSV export helpers. Browser APIs are touched only inside the functions (called from event handlers). */

export interface CsvRow {
  section: string
  name: string
  symbol?: string
  value: number | string
  unit?: string
}

function cell(v: string): string {
  return /[",\n;]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v
}

/** RFC 4180 CSV: comma separator, dot decimal, full-precision numbers. */
export function buildCsv(header: string[], rows: CsvRow[]): string {
  const lines = [header.map(cell).join(',')]
  for (const r of rows) {
    const value = typeof r.value === 'number' ? (Number.isFinite(r.value) ? String(r.value) : '') : r.value
    lines.push([r.section, r.name, r.symbol ?? '', value, r.unit ?? ''].map((v) => cell(String(v))).join(','))
  }
  return lines.join('\r\n') + '\r\n'
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fall through */
  }
  return false
}

export function downloadText(filename: string, text: string, mime = 'text/csv;charset=utf-8'): void {
  if (typeof document === 'undefined') return
  // BOM so spreadsheet apps read the UTF-8 symbols (σ, δ, mm²) correctly.
  const blob = new Blob(['﻿', text], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
