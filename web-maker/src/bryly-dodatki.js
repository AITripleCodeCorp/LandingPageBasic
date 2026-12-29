// Kule i płaskie wielokąty do modeli z src/bryly.js.
import { odejmij, iloczyn, norma, skalar } from './bryly.js'
const UV = [[9, 9, 99, 99], [9, 9, 99, 99], [9, 9, 99, 99]]
const los = (i) => { const x = Math.sin(i * 37.7 + 5) * 43758.5; return x - Math.floor(x) }
/** Graniasta kula, np. korona drzewa. pion spłaszcza albo wydłuża */
export function kula(m, x, y, z, r, kolor, kolej = 0, { pion = 1, n = 9, ziarno = 1 } = {}) {
  const p = (i, j) => { const a = ((i % n) / n) * Math.PI * 2 + j * .35, b = (j / 6) * Math.PI, q = r * (j % 6 ? .9 + los((i % n) + j * 17 + ziarno * 31) * .2 : 1); return [x + Math.cos(a) * Math.sin(b) * q, y - Math.cos(b) * q * pion, z + Math.sin(a) * Math.sin(b) * q] }
  const t = (A, B, C, k) => { const N = norma(iloczyn(odejmij(B, A), odejmij(C, A))), s = skalar(N, odejmij(A, [x, y, z])) < 0 ? -1 : 1; m.trojkat([A, B, C], N.map((v) => v * s), kolor.map((v) => v * (.9 + los(k + ziarno) * .2)), UV, kolej, 0) }
  for (let j = 0; j < 6; j++) for (let i = 0; i < n; i++) { const A = p(i, j), B = p(i + 1, j), C = p(i + 1, j + 1), D = p(i, j + 1); if (j) t(A, B, C, i + j * 9); if (j < 5) t(A, C, D, i + j * 9 + 3) }
  return m
}
/** Poziomy wielokąt wypukły na wysokości y, punkty [x, z] */
export function plama(m, punkty, y, kolor, kolej = 0) {
  const [a, ...r] = punkty.map(([x, z]) => [x, y, z])
  for (let i = 0; i < r.length - 1; i++) m.trojkat([a, r[i], r[i + 1]], [0, 1, 0], kolor, UV, kolej, 0)
  return m
}
export const elipsa = (x, z, rx, rz, n = 30) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return [x + Math.cos(a) * rx, z + Math.sin(a) * rz] })
