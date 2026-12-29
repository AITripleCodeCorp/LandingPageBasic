// Konstrukcje z drewna dla Drewaltu, złożone z belek z src/bryly.js. Wymiary w metrach.
import { model, odejmij, plus, norma, SOSNA, JASNA, CIEMNA } from '../bryly.js'

const stol = (m, x, z, y = 0, kolej = 0) => {
  for (let i = 0; i < 5; i++) m.belka([x - .95, y + .74, z - .34 + i * .17], [x + .95, y + .74, z - .34 + i * .17], .155, .045, { kolor: JASNA, kolej })
  for (const s of [-1, 1]) { m.belka([x + s * .72, y, z - .3], [x + s * .72, y + .7, z + .12], .09, .07, { kolej }).belka([x + s * .72, y, z + .3], [x + s * .72, y + .7, z - .12], .09, .07, { kolej }) }
  return m.belka([x - .72, y + .36, z], [x + .72, y + .36, z], .09, .06, { kolej })
}
const lawka = (m, x, z, y = 0, kolej = 0) => {
  for (const o of [-.09, .09]) m.belka([x - .9, y + .45, z + o], [x + .9, y + .45, z + o], .165, .045, { kolor: JASNA, kolej })
  for (const s of [-.68, .68]) m.belka([x + s, y, z], [x + s, y + .43, z], .28, .06, { kolej })
  return m
}
const fotel = (m, x, z, k = 1) => { // k: w którą stronę patrzy, 1 albo -1
  for (let i = 0; i < 5; i++) m.belka([x + k * (.32 - i * .15), .36 - i * .025, z - .3], [x + k * (.32 - i * .15), .36 - i * .025, z + .3], .135, .03, { kolor: JASNA, gora: [k * -.16, 1, 0] })
  for (let i = 0; i < 5; i++) m.belka([x - k * .3, .24, z - .26 + i * .13], [x - k * .62, 1.0 - Math.abs(i - 2) * .04, z - .26 + i * .13], .12, .03, { kolor: JASNA, gora: [k, .4, 0] })
  for (const s of [-.37, .37]) m.belka([x + k * .4, .56, z + s], [x - k * .5, .56, z + s], .14, .035, { kolor: JASNA }).belka([x + k * .33, 0, z + s], [x + k * .33, .54, z + s], .05, .1).belka([x - k * .4, 0, z + s], [x - k * .34, .54, z + s], .05, .1)
  return m
}

/** Altana na planie sześciokąta. Etapy: 0 podłoga, 1 słupy, 2 wieniec z mieczami, 3 krokwie, 4 dach, 5 balustrada i ławki */
export function altana() {
  const m = model(), R = 2.3, kier = (i) => { const a = ((i * 60 + 30) * Math.PI) / 180; return [Math.cos(a), 0, Math.sin(a)] }, w = (i, r, y) => { const k = kier(i); return [k[0] * r, y, k[2] * r] }
  for (let z = -R + .1; z < R; z += .15) { const pol = Math.min(R * Math.cos(Math.PI / 6), (R * 1.0 - Math.abs(z)) * Math.sqrt(3)); if (pol > .1) m.belka([-pol, .14, z], [pol, .14, z], .138, .04, { kolor: JASNA, kolej: ((z + R) / (2 * R)) * .6 }) }
  const wejscie = 1
  for (let i = 0; i < 6; i++) {
    const k = (i / 6) * .55, a = w(i, R, 0), b = w(i + 1, R, 0), u = norma(odejmij(b, a)), na = (p, y) => [p[0], y, p[2]]
    m.belka(na(a, .06), na(b, .06), .06, .12, { kolej: k, kolor: CIEMNA })
    m.belka(na(a, .1), na(a, 2.25), .14, .14, { kolej: 1 + k, gora: kier(i) })
    m.belka(plus(na(a, 2.32), u, -.07), plus(na(b, 2.32), u, .07), .14, .15, { kolej: 2 + k })
    m.belka(plus(na(a, 1.72), u, .05), plus(na(a, 2.26), u, .55), .08, .09, { kolej: 2.35 + k * .5 }).belka(plus(na(b, 1.72), u, -.05), plus(na(b, 2.26), u, -.55), .08, .09, { kolej: 2.35 + k * .5 })
    m.belka(w(i, R * 1.2, 2.2), [0, 3.72, 0], .08, .13, { kolej: 3 + k })
    const n = norma([kier(i)[0] + kier(i + 1)[0], 2.15, kier(i)[2] + kier(i + 1)[2]]), N = 15
    for (let r = 0; r < N; r++) { const f = r / N, q = R * 1.27 * (1 - f), y = 2.26 + f * 1.62; m.belka(w(i, q, y), w(i + 1, q, y), .235, .035, { kolej: 4 + f * .55, gora: n, kolor: r % 2 ? SOSNA : [.84, .59, .32] }) }
    if (i !== wejscie) {
      const A = plus(a, u, .08), B = plus(b, u, -.08); m.belka(na(A, 1.0), na(B, 1.0), .1, .05, { kolej: 5 + k, kolor: JASNA }).belka(na(A, .3), na(B, .3), .05, .07, { kolej: 5 + k })
      const dl = Math.hypot(...odejmij(B, A)); for (let x = .12; x < dl; x += .155) m.belka(na(plus(A, u, x), .3), na(plus(A, u, x), .98), .04, .04, { kolej: 5.05 + k, kolor: JASNA })
      m.belka(w(i, R * .8, .5), w(i + 1, R * .8, .5), .36, .045, { kolej: 5.1 + k, kolor: JASNA })
    }
  }
  return m.belka([0, 3.7, 0], [0, 4.12, 0], .1, .1, { kolej: 4.58 })
}
/** Wiata z dwuspadowym dachem, długa na d i szeroka na s */
export function wiata({ d = 5, s = 3.5, h = 2.3, m = model(), pole = 2 } = {}) {
  const X = d / 2 - .25, Z = s / 2, kal = h + .16 + (Z + .1) * .62
  for (const z of [-Z, Z]) {
    for (let i = 0; i <= pole; i++) { const x = -X + (2 * X * i) / pole; m.belka([x, 0, z], [x, h, z], .16, .16, { gora: [0, 0, 1] }); for (const k of [-1, 1]) if ((i > 0 || k > 0) && (i < pole || k < 0)) m.belka([x + k * .06, h - .62, z], [x + k * .62, h - .04, z], .09, .1); m.belka([x, h - .6, z - Math.sign(z) * .06], [x, h, z - Math.sign(z) * .6], .09, .1, { gora: [1, 0, 0] }) }
    m.belka([-d / 2, h + .08, z], [d / 2, h + .08, z], .15, .18)
  }
  for (let i = 0; i <= pole; i++) { const x = -X + (2 * X * i) / pole; m.belka([x, h + .08, -Z], [x, h + .08, Z], .13, .16) ; m.belka([x, h + .1, 0], [x, kal - .1, 0], .12, .12, { gora: [0, 0, 1] }) }
  const krokwi = Math.round(d / .72)
  for (const k of [-1, 1]) {
    for (let i = 0; i <= krokwi; i++) { const x = -d / 2 + .04 + ((d - .08) * i) / krokwi; m.belka([x, h + .02, k * (Z + .45)], [x, kal, 0], .07, .15) }
    const A = [0, h + .1, k * (Z + .52)], B = [0, kal + .11, 0], n = norma([0, Z + .52, k * (kal - h)]), N = Math.round(Math.hypot(...odejmij(B, A)) / .16)
    for (let i = 0; i <= N; i++) { const p = plus(A, odejmij(B, A), i / N); m.belka([-d / 2 - .15, p[1], p[2]], [d / 2 + .15, p[1], p[2]], .158, .03, { gora: n, kolor: i % 2 ? SOSNA : [.85, .6, .33] }) }
  }
  return m.belka([-d / 2 - .16, kal + .16, 0], [d / 2 + .16, kal + .16, 0], .2, .05, { kolor: CIEMNA })
}
export function zadaszenie({ dom = true } = {}) {
  const m = model(), tynk = { kolor: [.95, .92, .86], drewno: false }, szyba = { kolor: [.3, .4, .44], drewno: false }
  if (dom) m.belka([-3.6, 1.65, -1.7], [3.6, 1.65, -1.7], .2, 3.3, tynk)
  if (dom) for (const x of [-1.5, 0]) m.belka([x + .05, 1.15, -1.58], [x + 1.45, 1.15, -1.58], .04, 2.2, szyba).belka([x, 0, -1.57], [x, 2.3, -1.57], .08, .06, { gora: [0, 0, 1] })
  if (dom) m.belka([1.5, 0, -1.57], [1.5, 2.3, -1.57], .08, .06, { gora: [0, 0, 1] }).belka([-1.54, 2.3, -1.57], [1.54, 2.3, -1.57], .06, .08)
  for (const x of [-2.7, 0, 2.7]) { m.belka([x, 0, 1.5], [x, 2.2, 1.5], .15, .15, { gora: [0, 0, 1] }); for (const k of [-1, 1]) if (x * k < 2) m.belka([x + k * .05, 1.6, 1.5], [x + k * .6, 2.18, 1.5], .09, .1) }
  m.belka([-3, 2.28, 1.5], [3, 2.28, 1.5], .15, .18).belka([-3, 2.86, -1.52], [3, 2.86, -1.52], .1, .18)
  for (let i = 0; i <= 8; i++) { const x = -2.94 + i * .735; m.belka([x, 2.95, -1.6], [x, 2.3, 1.95], .07, .15) }
  for (let i = 0; i <= 22; i++) { const f = i / 22; m.belka([-3.1, 3.06 - f * .66, -1.62 + f * 3.62], [3.1, 3.06 - f * .66, -1.62 + f * 3.62], .162, .03, { gora: [0, 1, .18], kolor: i % 2 ? SOSNA : [.85, .6, .33] }) }
  return dom ? lawka(stol(m, 0, .1), 0, .85) : m
}
export function taras() {
  const m = model()
  for (let i = 0; i < 24; i++) m.belka([-2.7, .4, -1.68 + i * .146], [2.7, .4, -1.68 + i * .146], .136, .04, { kolor: i % 2 ? JASNA : [.92, .72, .46] })
  m.belka([-2.7, .2, 1.72], [2.7, .2, 1.72], .04, .36, { kolor: SOSNA }).belka([2.7, .2, -1.74], [2.7, .2, 1.74], .04, .36).belka([-2.7, .2, -1.74], [-2.7, .2, 1.74], .04, .36)
  for (let i = 0; i < 2; i++) for (const o of [0, .145]) m.belka([-1.9, .27 - i * .13, 1.82 + i * .3 + o], [-.1, .27 - i * .13, 1.82 + i * .3 + o], .136, .04, { kolor: JASNA })
  m.belka([-1.86, .1, 1.95], [-.14, .1, 1.95], .3, .2, { kolor: CIEMNA })
  for (const x of [-2.6, -.9, .9, 2.6]) m.belka([x, .4, -1.62], [x, 1.42, -1.62], .1, .1, { gora: [0, 0, 1] })
  for (const y of [.62, .82, 1.02, 1.22]) m.belka([-2.6, y, -1.6], [2.6, y, -1.6], .035, .12)
  m.belka([-2.7, 1.45, -1.62], [2.7, 1.45, -1.62], .15, .045, { kolor: JASNA })
  return lawka(lawka(stol(m, 1.1, -.2, .42), 1.1, -.85, .42), 1.1, .45, .42)
}
export function meble() { const m = model(); lawka(lawka(stol(m, 0, 0), 0, -.72), 0, .72); fotel(m, -2.1, .5, 1); return fotel(m, 2.1, -.3, -1) }
export const zMeblami = (m) => lawka(lawka(stol(m, 0, 0), 0, -.72), 0, .72)
