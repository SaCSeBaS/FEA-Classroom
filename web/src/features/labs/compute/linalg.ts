/**
 * Tiny dense linear algebra for the in-browser FEM solves. The systems here are
 * at most a few dozen unknowns, so Gaussian elimination with partial pivoting
 * is exact enough and much clearer to read than anything clever.
 */

export type Matrix = number[][]

export function zeros(rows: number, cols = rows): Matrix {
  return Array.from({ length: rows }, () => new Array<number>(cols).fill(0))
}

export function clone(A: Matrix): Matrix {
  return A.map((r) => r.slice())
}

/** Extracts rows/cols `idx` from a square matrix. */
export function submatrix(A: Matrix, idx: number[]): Matrix {
  return idx.map((i) => idx.map((j) => A[i][j]))
}

export function matVec(A: Matrix, x: number[]): number[] {
  return A.map((row) => row.reduce((s, a, j) => s + a * x[j], 0))
}

function maxAbs(A: Matrix): number {
  let m = 0
  for (const r of A) for (const v of r) m = Math.max(m, Math.abs(v))
  return m
}

/** Relative pivot tolerance used for rank and singularity decisions. */
export const PIVOT_TOL = 1e-10

/**
 * Numerical rank by row reduction with partial pivoting. A pivot smaller than
 * `tol × max|A|` counts as zero.
 */
export function rank(A: Matrix, tol = PIVOT_TOL): number {
  const M = clone(A)
  const rows = M.length
  if (rows === 0) return 0
  const cols = M[0].length
  const scale = maxAbs(M) || 1
  let r = 0
  for (let c = 0; c < cols && r < rows; c++) {
    let p = r
    for (let i = r + 1; i < rows; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i
    if (Math.abs(M[p][c]) <= tol * scale) continue
    ;[M[r], M[p]] = [M[p], M[r]]
    for (let i = r + 1; i < rows; i++) {
      const f = M[i][c] / M[r][c]
      if (f === 0) continue
      for (let k = c; k < cols; k++) M[i][k] -= f * M[r][k]
    }
    r++
  }
  return r
}

export type SolveResult = { ok: true; x: number[] } | { ok: false; singular: true }

/** Solves A x = b; reports a singular matrix instead of returning garbage. */
export function solve(A: Matrix, b: number[], tol = PIVOT_TOL): SolveResult {
  const n = b.length
  if (n === 0) return { ok: true, x: [] }
  const M = A.map((row, i) => [...row, b[i]])
  const scale = maxAbs(A) || 1
  for (let c = 0; c < n; c++) {
    let p = c
    for (let i = c + 1; i < n; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i
    if (Math.abs(M[p][c]) <= tol * scale) return { ok: false, singular: true }
    ;[M[c], M[p]] = [M[p], M[c]]
    for (let i = c + 1; i < n; i++) {
      const f = M[i][c] / M[c][c]
      if (f === 0) continue
      for (let k = c; k <= n; k++) M[i][k] -= f * M[c][k]
    }
  }
  const x = new Array<number>(n).fill(0)
  for (let i = n - 1; i >= 0; i--) {
    let s = M[i][n]
    for (let k = i + 1; k < n; k++) s -= M[i][k] * x[k]
    x[i] = s / M[i][i]
  }
  return { ok: true, x }
}

/**
 * One vector of the null space of a (singular) square matrix, normalised to a
 * largest component of 1 - the shape of a mechanism / rigid-body mode. Returns
 * null when the matrix is not singular.
 */
export function nullVector(A: Matrix, tol = PIVOT_TOL): number[] | null {
  const M = clone(A)
  const n = M.length
  if (n === 0) return null
  const scale = maxAbs(M) || 1
  const pivotCols: number[] = []
  let r = 0
  for (let c = 0; c < n && r < n; c++) {
    let p = r
    for (let i = r + 1; i < n; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i
    if (Math.abs(M[p][c]) <= tol * scale) continue
    ;[M[r], M[p]] = [M[p], M[r]]
    // Reduced row echelon form, so back-substitution is direct.
    const piv = M[r][c]
    for (let k = c; k < n; k++) M[r][k] /= piv
    for (let i = 0; i < n; i++) {
      if (i === r) continue
      const f = M[i][c]
      if (f === 0) continue
      for (let k = c; k < n; k++) M[i][k] -= f * M[r][k]
    }
    pivotCols.push(c)
    r++
  }
  if (pivotCols.length === n) return null
  const free = [...Array(n).keys()].find((c) => !pivotCols.includes(c))!
  const x = new Array<number>(n).fill(0)
  x[free] = 1
  pivotCols.forEach((c, row) => {
    x[c] = -M[row][free]
  })
  const m = Math.max(...x.map(Math.abs)) || 1
  return x.map((v) => v / m)
}
