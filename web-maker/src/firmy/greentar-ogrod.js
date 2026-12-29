// Działka 9 × 7 m w 3D dla Greentaru. etap 0–4 odpowiada etapom budowy z greentar.js.
import { model } from '../bryly.js'
import { kula, plama, elipsa } from '../bryly-dodatki.js'
const los = (i) => { const x = Math.sin(i * 57.3 + 9) * 43758.5; return x - Math.floor(x) }
const T = .4, X = 4.5, Z = 3.4, G = { drewno: false }
const KAMIEN = [.8, .78, .74], ZIEMIA = [.52, .36, .25], TRAWA = [.5, .72, .3], LISC = [.3, .56, .3]
const STAW = [2, .9, 1.55, 1.15], SCIEZKA = Array.from({ length: 11 }, (_, i) => { const t = i / 10; return [-1.2 + Math.sin(t * 2.6) * .75 - t * .7, 3.05 - t * 3.3, t] })
const DRZEWA = [[3.35, -1.75, 1.15], [-3.6, 1.2, .95], [.55, -2.1, .8]]

export function ogrod(etap = 4) {
  const m = model()
  m.belka([-X, T / 2, 0], [X, T / 2, 0], Z * 2, T, { kolor: ZIEMIA, ...G })
  for (const [x, z] of [[-X, -Z], [X, -Z], [-X, Z], [X, Z]]) m.belka([x * .97, T, z * .96], [x * .97, T + .5, z * .96], .06, .06, { kolor: [.95, .45, .15], ...G })
  // Gruz i chwasty znikają, gdy działka jest uporządkowana
  if (etap < 2) for (let i = 0; i < 46; i++) { const x = (los(i) - .5) * 8, z = (los(i + 60) - .5) * 5.8, s = .1 + los(i + 120) * .26; if (i % 3) m.belka([x, T + s * .3, z], [x + s, T + s * .5, z + s * .4], s, s * .7, { kolor: i % 2 ? [.68, .66, .63] : [.74, .4, .28], ...G }); else kula(m, x, T + s * .6, z, s * 1.2, [.52, .55, .25], 0, { ziarno: i, n: 6 }) }
  if (etap >= 1) { // projekt: białe linie na ziemi
    const linia = (p, zamk, k) => p.forEach((a, i) => { const b = p[i + 1] ?? (zamk ? p[0] : null); if (b) m.belka([a[0], T + .02, a[1]], [b[0], T + .02, b[1]], .07, .03, { kolor: [1, 1, 1], kolej: 1 + k + (i / p.length) * .3, ...G }) })
    linia(elipsa(STAW[0], STAW[1], STAW[2], STAW[3]), true, 0); linia([[-3.7, -2.9], [-1, -2.9], [-1, -.5], [-3.7, -.5]], true, .1)
    for (const s of [-.42, .42]) linia(SCIEZKA.map(([x, z]) => [x + s, z]), false, .2)
    DRZEWA.forEach(([x, z, r]) => linia(elipsa(x, z, r * .8, r * .8, 18), true, .25))
  }
  if (etap >= 3) {
    const n = 22; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), r = .9 + los(i) * .2; m.belka([STAW[0] + c * STAW[2] - s * .2, T + .09, STAW[1] + s * STAW[3] + c * .2], [STAW[0] + c * STAW[2] + s * .2, T + .09, STAW[1] + s * STAW[3] - c * .2], .3 * r, .2, { kolor: KAMIEN.map((v) => v * r), kolej: 3 + (i / n) * .3, ...G }) }
    plama(m, elipsa(STAW[0], STAW[1], STAW[2] * .97, STAW[3] * .97).reverse(), T + .1, [.25, .6, .78], 3.35)
    SCIEZKA.forEach(([x, z, t]) => m.belka([x - .42, T + .05, z], [x + .42, T + .05, z], .27, .1, { kolor: KAMIEN.map((v) => v * (.94 + los(z * 9) * .1)), kolej: 3.1 + t * .3, ...G }))
    for (let i = 0; i < 16; i++) m.belka([-3.7, T + .1, -2.83 + i * .15], [-1, T + .1, -2.83 + i * .15], .14, .05, { kolej: 3.2 + i * .012, kolor: [.86, .62, .38] })
    for (const x of [-3.55, -1.15]) { for (const z of [-2.75, -.65]) m.belka([x, T, z], [x, T + 2.05, z], .12, .12, { kolej: 3.4, gora: [1, 0, 0] }); m.belka([x, T + 2.1, -3], [x, T + 2.1, -.4], .1, .15, { kolej: 3.5 }) }
    for (let i = 0; i < 11; i++) m.belka([-3.85, T + 2.23, -2.9 + i * .24], [-.85, T + 2.23, -2.9 + i * .24], .06, .12, { kolej: 3.55 + i * .01 })
    for (const [x, z] of [[-2.6, 2.7], [-.2, .9], [.4, 2.7], [3.9, 2.4]]) m.belka([x, T, z], [x, T + .55, z], .07, .07, { kolor: [.14, .16, .18], kolej: 3.5, ...G }).belka([x, T + .55, z], [x, T + .68, z], .13, .13, { kolor: [1, .86, .4], kolej: 3.52, ...G })
  }
  if (etap >= 4) {
    m.belka([-X + .04, T + .025, 0], [X - .04, T + .025, 0], Z * 2 - .08, .07, { kolor: TRAWA, kolej: 4.5, ...G })
    for (let i = 0; i < 6; i++) m.belka([-X + .75 + i * 1.5, T + .062, -Z + .05], [-X + .75 + i * 1.5, T + .062, Z - .05], .75, .008, { kolor: [.56, .77, .35], kolej: 4.52, ...G })
    DRZEWA.forEach(([x, z, r], i) => { m.belka([x, T, z], [x, T + r * 1.5, z], .16 * r, .16 * r, { kolor: [.5, .36, .26], kolej: 4 + i * .05 }); [[0, 2, 0, 1], [.5, 1.6, .25, .68], [-.5, 1.65, -.2, .7], [.05, 1.5, -.5, .6]].forEach(([a, b, c, q], k) => kula(m, x + a * r, T + b * r, z + c * r, q * r * .86, i === 2 ? [.95, .62, .7] : [LISC[0] + k * .03, LISC[1] + k * .03, LISC[2]], 4.05 + i * .05, { ziarno: i * 9 + k })) })
    for (let i = 0; i < 5; i++) m.belka([1.65 + i * .56, T + .5, -3.08], [2.2 + i * .56, T + .5, -3.08], .5, 1, { kolor: [.24, .47, .27], kolej: 4.15 + i * .02, ...G })
    const KW = [[.96, .5, .62], [1, .83, .35], [.72, .55, .9], [1, 1, .97]]
    for (let i = 0; i < 26; i++) { const a = 1.9 + (i / 26) * 3.3, r = 1.32 + (i % 2) * .2, x = STAW[0] + Math.cos(a) * STAW[2] * r, z = STAW[1] + Math.sin(a) * STAW[3] * r; if (Math.abs(x) < X - .2 && Math.abs(z) < Z - .2) { kula(m, x, T + .16, z, .17, [.34, .6, .3], 4.25 + i * .004, { n: 6, ziarno: i }); kula(m, x, T + .33, z, .11, KW[i % 4], 4.27 + i * .004, { n: 6, ziarno: i }) } }
    for (let i = 0; i < 7; i++) kula(m, -4.05 + (i % 2) * .16, T + .24, -2.8 + i * .5, .3, i % 2 ? [.4, .62, .3] : [.62, .72, .36], 4.3, { ziarno: i + 40, n: 7 })
    for (let i = 0; i < 5; i++) kula(m, -3.9 + i * .5, T + .2, 2.98, .24, KW[i % 3], 4.32, { ziarno: i + 60, n: 7 })
  }
  return m
}
export const KAMERA = { obrot: .5, nachylenie: .52, odleglosc: 16, cel: [0, .7, 0], kat: 34, kreska: .35 }
