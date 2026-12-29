// Meble ze stali i drewna w 3D, złożone z belek z src/bryly.js. Wymiary w metrach.
import { model } from '../bryly.js'
const STAL = { kolor: [.15, .155, .165], drewno: false }, DAB = [.77, .54, .32]

/** nogi: rama, x, trapez albo pajak */
export function stol({ d = 1.8, s = .9, h = .75, nogi = 'rama', x = 0, z = 0, m = model() } = {}) {
  const p = .06, H = h - .045, n = Math.max(3, Math.round(s / .19)), q = s / 2 - .09, X = d / 2 - Math.min(.3, d * .14)
  for (let i = 0; i < n; i++) { const o = -s / 2 + (s / n) * (i + .5); m.belka([x - d / 2, h - .0225, z + o], [x + d / 2, h - .0225, z + o], s / n - .003, .045, { kolor: DAB }) }
  const r = (a, b) => m.belka([x + a[0], a[1], z + a[2]], [x + b[0], b[1], z + b[2]], p, p, { ...STAL, gora: [1, 0, 0] })
  for (const k of [-1, 1]) {
    const w = k * X, gora = H - p / 2, dol = p / 2
    if (nogi !== 'pajak') r([w, gora, -q - p / 2], [w, gora, q + p / 2])
    if (nogi === 'rama') { r([w, dol, -q - p / 2], [w, dol, q + p / 2]); for (const o of [-q, q]) r([w, dol, o], [w, gora, o]) }
    if (nogi === 'trapez') { const o = q * .58; r([w, dol, -o - p / 2], [w, dol, o + p / 2]); for (const j of [-1, 1]) r([w, dol, j * o], [w, gora, j * q]) }
    if (nogi === 'x') { r([w, dol, -q], [w, gora, q]); r([w, dol, q], [w, gora, -q]); for (const o of [-q, q]) m.belka([x + w, .015, z + o - .07 * Math.sign(o)], [x + w, .015, z + o + .05 * Math.sign(o)], p, .03, STAL) }
    if (nogi === 'pajak') for (const j of [-1, 1]) r([k * d * .07, gora, j * .07], [k * (d / 2 - .14), dol, j * q])
  }
  for (const o of nogi === 'pajak' ? [0] : [-.1, .1]) m.belka([x - X, H - p / 2, z + o], [x + X, H - p / 2, z + o], .05, .04, STAL)
  return m
}
export function krzeslo(m, x, z, k = 1, h = .46) {
  const r = (a, b) => m.belka([x + a[0], a[1], z + a[2] * k], [x + b[0], b[1], z + b[2] * k], .025, .025, { ...STAL, gora: [1, 0, .01] })
  for (const s of [-.2, .2]) { r([s, 0, .2], [s, h, .2]); r([s, 0, -.2], [s, .86, -.24]); r([s, .13, -.2], [s, .13, .2]); r([s, h, -.2], [s, h, .2]) }
  for (let i = 0; i < 3; i++) m.belka([x - .22, h + .02, z + (-.14 + i * .14) * k], [x + .22, h + .02, z + (-.14 + i * .14) * k], .136, .025, { kolor: DAB })
  for (let i = 0; i < 2; i++) m.belka([x - .2, .68 + i * .13, z - .225 * k], [x + .2, .68 + i * .13, z - .225 * k], .02, .11, { kolor: DAB })
  return m
}
export function regal(m = model(), x = 0, z = 0, d = 1.5, h = 2) {
  for (const s of [-1, 1]) { for (const o of [-.16, .16]) m.belka([x + s * d / 2, 0, z + o], [x + s * d / 2, h, z + o], .035, .035, { ...STAL, gora: [1, 0, 0] }); m.belka([x + s * d / 2, h - .02, z - .16], [x + s * d / 2, h - .02, z + .16], .035, .035, STAL) }
  m.belka([x - d / 2, .3, z - .17], [x + d / 2, h - .3, z - .17], .02, .02, { ...STAL, gora: [0, 0, 1] })
  for (let i = 0; i < 5; i++) { const y = .16 + i * (h - .24) / 4; for (const o of [-.08, .08]) m.belka([x - d / 2 + .02, y, z + o], [x + d / 2 - .02, y, z + o], .158, .035, { kolor: DAB }) }
  const K = [[.75, .24, .16], [.93, .73, .3], [.2, .42, .42], [.92, .9, .84], [.3, .32, .5]]
  ;[[1, -.6, 7], [2, .1, 6], [3, -.62, 5], [3, .3, 4]].forEach(([p, o, n], j) => { for (let i = 0; i < n; i++) { const y = .18 + p * (h - .24) / 4, w = .2 + ((i * 7 + j) % 4) * .025; m.belka([x + o + i * .045, y, z], [x + o + i * .045, y + w, z], .17, .036, { kolor: K[(i + j) % 5], drewno: false, gora: [1, 0, 0] }) } })
  return m
}
export function schody() {
  const m = model(), N = 9, g = .27, w = .2, Z = .5
  for (const o of [-Z + .08, Z - .08]) m.belka([-g * .2, .02, o], [N * g, N * w + .05, o], .06, .16, STAL)
  for (let i = 0; i < N; i++) { const x = i * g + .14, y = (i + 1) * w; for (const o of [-.075, .075]) m.belka([x + o, y, -Z], [x + o, y, Z], .148, .045, { kolor: DAB }) }
  m.belka([N * g + .55, N * w + .1, 0], [N * g - .02, N * w + .1, 0], 1.1, .14, STAL)
  const po = (i, y) => [i * g + .14, (i + 1) * w + y, Z - .03]
  for (let i = 0; i < N; i++) m.belka(po(i, .02), po(i, .92), .02, .02, { ...STAL, gora: [1, 0, 0] })
  m.belka(po(-.3, .95), po(N - .8, .95), .05, .04, { kolor: DAB }).belka([.1, 0, Z - .03], [.1, 1.13, Z - .03], .045, .045, { ...STAL, gora: [1, 0, 0] })
  for (let i = 0; i <= 5; i++) m.belka([N * g + i * .11, N * w + .16, Z - .03], [N * g + i * .11, N * w + 1.1, Z - .03], .02, .02, { ...STAL, gora: [1, 0, 0] })
  return m.belka([N * g - .12, N * w + 1.13, Z - .03], [N * g + .58, N * w + 1.13, Z - .03], .05, .04, { kolor: DAB })
}
export function scianka() {
  const m = model(), d = 3.2, h = 2.4, s = (a, b, w = .04, g = .06) => m.belka(a, b, w, g, { ...STAL, gora: [0, 0, 1] })
  s([-d / 2, .03, 0], [d / 2, .03, 0], .06, .07); s([-d / 2, h, 0], [d / 2, h, 0], .06, .07)
  for (const x of [-1.6, -.8, 0, .8, 1.6]) s([x, 0, 0], [x, h + .03, 0], Math.abs(x) === .8 || x === 0 ? .05 : .07)
  for (const y of [.62, 1.21, 1.8]) for (const x of [-1.6, -.8, .8]) s([x, y, 0], [x + .8, y, 0], .025, .04)
  for (const y of [.62, 1.21, 1.8]) m.belka([.02, y, .02], [.55, y, .6], .025, .04, { ...STAL }) // otwarte drzwi
  m.belka([.02, .06, .02], [.55, .06, .6], .05, .04, STAL).belka([.02, h - .06, .02], [.55, h - .06, .6], .05, .04, STAL).belka([.55, .04, .6], [.55, h - .04, .6], .05, .05, STAL).belka([.52, 1.0, .63], [.52, 1.3, .63], .02, .06, { kolor: DAB })
  return stol({ d: 1.5, s: .8, x: -.2, z: -1.3, m })
}
export const jadalnia = () => { const m = stol({ d: 2 }); for (const x of [-.5, .5]) { krzeslo(m, x, .62, -1); krzeslo(m, x, -.66, 1) } return regal(m, -.1, -1.75, 1.7) }
