// Dom z dachem w 3D dla dekarza. Kształt i pokrycie dachu można zmieniać. Wymiary w metrach.
import { model, odejmij, plus, iloczyn, norma } from '../bryly.js'
const los = (i) => { const x = Math.sin(i * 41.3 + 2) * 43758.5; return x - Math.floor(x) }
const G = { drewno: false }, mieszaj = (a, b, t) => plus(a, odejmij(b, a), t), dl = (a, b) => Math.hypot(...odejmij(b, a))
export const KOLORY = { ceglasty: ['Ceglasty', [.74, .3, .18]], grafit: ['Grafitowy', [.24, .26, .29]], braz: ['Brązowy', [.38, .23, .16]], zielony: ['Zielony', [.2, .36, .28]] }
export const KSZTALTY = { dwuspadowy: 'Dwuspadowy', kopertowy: 'Kopertowy', plaski: 'Płaski' }
export const POKRYCIA = { dachowka: 'Dachówka', blachodachowka: 'Blachodachówka', rabek: 'Blacha na rąbek' }

/** Połać: okap A–B, kalenica D–C. Etapy: 1 krokwie, 2 łaty, 3 pokrycie od okapu w górę */
function polac(m, [A, B, C, D], pokrycie, kolor) {
  let n = norma(iloczyn(odejmij(B, A), odejmij(D, A))); if (n[1] < 0) n = n.map((v) => -v)
  const wys = dl(mieszaj(A, B, .5), mieszaj(D, C, .5)), w = (s, f, o = 0) => plus(mieszaj(mieszaj(A, B, s), mieszaj(D, C, s), f), n, o), ile = Math.round(dl(A, B) / .75)
  for (let i = 0; i <= ile; i++) m.belka(w(i / ile, 0, -.12), w(i / ile, 1, -.12), .08, .17, { gora: n, kolej: 1 + (i / ile) * .35 })
  const L = 9; for (let i = 0; i < L; i++) m.belka(w(0, i / L, -.01), w(1, i / L, -.01), .07, .04, { gora: n, kolej: 2 + (i / L) * .4, kolor: [.93, .74, .48] })
  if (pokrycie === 'rabek') {
    const N = Math.round(dl(A, B) / .46), R = 6
    for (let r = 0; r < R; r++) { const f0 = r / R, f1 = (r + 1) / R, a = mieszaj(w(0, f0, .04), w(0, f1, .04), .5), b = mieszaj(w(1, f0, .04), w(1, f1, .04), .5); m.belka(a, b, wys / R + .02, .03, { gora: n, kolor, kolej: 3 + f0 * .5, ...G }) }
    const os = odejmij(B, A), prost = odejmij(mieszaj(D, C, .5), mieszaj(A, B, .5))
    for (let i = 0; i <= N; i++) { const p = mieszaj(A, B, i / N), t = [D, C].map((q, k) => [q, k]), lewo = odejmij(D, A), prawo = odejmij(C, B), d = dl(A, B), u = norma(os), sL = lewo.reduce((s, v, j) => s + v * u[j], 0), sP = -prawo.reduce((s, v, j) => s + v * u[j], 0), x = (i / N) * d, f = Math.min(1, sL > .01 ? x / sL : 1, sP > .01 ? (d - x) / sP : 1); if (f > .03) m.belka(plus(p, n, .08), plus(plus(p, prost, f), n, .08), .03, .06, { gora: n, kolor: kolor.map((v) => v * 1.12), kolej: 3.5, ...G }) }
  } else {
    const R = Math.round(wys / (pokrycie === 'dachowka' ? .26 : .36)), sz = pokrycie === 'dachowka' ? .27 : .2, h = wys / R
    for (let r = 0; r < R; r++) {
      const f = (r + .42) / R, a = w(0, f, .05), b = w(1, f, .05), d = dl(a, b), N = Math.max(1, Math.round(d / sz)), gg = norma(plus(n, norma(odejmij(mieszaj(D, C, .5), mieszaj(A, B, .5))), -.13))
      if (d < .06) continue
      for (let i = 0; i < N; i++) { const j = pokrycie === 'dachowka' ? .88 + los(r * 53 + i) * .24 : 1, q = i % 2 ? .012 : 0; m.belka(plus(mieszaj(a, b, i / N), n, q), plus(mieszaj(a, b, (i + .97) / N), n, q), h * 1.16, pokrycie === 'dachowka' ? .045 : .03, { gora: gg, kolor: kolor.map((v) => v * j * (pokrycie === 'dachowka' || i % 2 ? 1 : 1.13)), kolej: 3 + (r / R) * .55, ...G }) }
    }
  }
}
export function dom({ ksztalt = 'dwuspadowy', pokrycie = 'dachowka', kolor = 'ceglasty' } = {}) {
  const m = model(), k = KOLORY[kolor][1], X = 3, Z = 2.1, H = 2.55, W = [.97, .95, .91], CIEMNY = [.2, .22, .24]
  m.belka([-X, H / 2, 0], [X, H / 2, 0], Z * 2, H, { kolor: W, ...G }).belka([-X - .04, .15, 0], [X + .04, .15, 0], Z * 2 + .08, .3, { kolor: [.55, .55, .55], ...G })
  const okno = (x, y, z, s, w, bok) => { const g = bok ? [1, 0, 0] : [0, 0, 1], a = bok ? [x, y, z - s / 2] : [x - s / 2, y, z], b = bok ? [x, y, z + s / 2] : [x + s / 2, y, z]; m.belka(a, b, w, .1, { gora: g, kolor: CIEMNY, ...G }).belka(mieszaj(a, b, .07), mieszaj(a, b, .47), w * .86, .13, { gora: g, kolor: [.62, .8, .9], ...G }).belka(mieszaj(a, b, .53), mieszaj(a, b, .93), w * .86, .13, { gora: g, kolor: [.62, .8, .9], ...G }) }
  okno(-1.7, 1.45, Z, 1.3, 1.15); okno(1.75, 1.45, Z, 1.3, 1.15); okno(X, 1.45, .1, 1.3, 1.15, true)
  m.belka([.0, 1.1, Z], [.95, 1.1, Z], 2.05, .1, { gora: [0, 0, 1], kolor: [.5, .32, .2] }).belka([-.2, .09, Z + .5], [1.15, .09, Z + .5], 1, .18, { kolor: [.7, .7, .69], ...G })
  const rynna = (a, b) => m.belka(a, b, .13, .1, { kolor: CIEMNY, kolej: 3.6, ...G }), rura = (x, z) => m.belka([x, .1, z], [x, H - .02, z], .09, .09, { kolor: CIEMNY, kolej: 3.62, gora: [1, 0, 0], ...G })
  if (ksztalt === 'plaski') {
    for (let i = 0; i < 9; i++) m.belka([-X + .2 + i * .7, H + .08, -Z], [-X + .2 + i * .7, H + .08, Z], .1, .18, { kolej: 1 + i * .04 })
    m.belka([-X, H + .2, 0], [X, H + .2, 0], Z * 2, .07, { kolor: [.93, .74, .48], kolej: 2, ...G })
    for (let i = 0; i < 7; i++) m.belka([-X + .43 + i * .857, H + .26, -Z], [-X + .43 + i * .857, H + .26, Z], .845, .05, { kolor: k.map((v) => v * (i % 2 ? 1 : 1.06)), kolej: 3 + i * .06, ...G })
    for (const s of [-1, 1]) m.belka([-X - .06, H + .28, s * Z], [X + .06, H + .28, s * Z], .2, .46, { kolor: W, kolej: 2.2, ...G }).belka([s * X, H + .28, -Z], [s * X, H + .28, Z], .2, .46, { kolor: W, kolej: 2.2, ...G }).belka([-X - .12, H + .53, s * Z], [X + .12, H + .53, s * Z], .3, .05, { kolor: k, kolej: 3.6, ...G }).belka([s * X, H + .53, -Z - .1], [s * X, H + .53, Z + .1], .3, .05, { kolor: k, kolej: 3.6, ...G })
    rura(X - .15, Z + .1)
  } else {
    const o = .45, E = H - .08, KAL = H + 2.05, x = X + (ksztalt === 'kopertowy' ? o : .4), z = Z + o, r = ksztalt === 'kopertowy' ? 1.15 : x
    polac(m, [[-x, E, z], [x, E, z], [r, KAL, 0], [-r, KAL, 0]], pokrycie, k); polac(m, [[x, E, -z], [-x, E, -z], [-r, KAL, 0], [r, KAL, 0]], pokrycie, k)
    if (ksztalt === 'kopertowy') { polac(m, [[x, E, z], [x, E, -z], [r, KAL, 0], [r, KAL, 0]], pokrycie, k); polac(m, [[-x, E, -z], [-x, E, z], [-r, KAL, 0], [-r, KAL, 0]], pokrycie, k)
      for (const a of [-1, 1]) for (const b of [-1, 1]) m.belka([a * x, E + .09, b * z], [a * r, KAL + .09, 0], .2, .09, { kolor: k.map((v) => v * .9), kolej: 3.6, ...G }); rynna([x + .05, E + .02, z], [x + .05, E + .02, -z])
    } else for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const y = H + (i + .5) * .152, q = Z * (1 - (i + .5) / 12.4); m.belka([s * (X - .06), y, -q], [s * (X - .06), y, q], .12, .154, { kolor: W, kolej: 0, ...G }) }
    m.belka([-r - .02, KAL + .1, 0], [r + .02, KAL + .1, 0], .26, .1, { kolor: k.map((v) => v * .9), kolej: 3.62, ...G }); rynna([-x, E + .02, z + .06], [x, E + .02, z + .06]); rura(X - .1, Z + .12)
    const s = norma([0, z, KAL - E]), q = .52, P = [-1.35, E + (KAL - E) * q, z * (1 - q)] // okno dachowe w połaci od frontu
    m.belka(plus(P, s, .1), plus([P[0] + .85, P[1], P[2]], s, .1), 1.05, .14, { gora: s, kolor: CIEMNY, kolej: 3.65, ...G }).belka(plus([P[0] + .08, P[1], P[2]], s, .13), plus([P[0] + .77, P[1], P[2]], s, .13), .88, .12, { gora: s, kolor: [.66, .84, .94], kolej: 3.65, ...G })
  }
  m.belka([1.35, H - .4, -.55], [1.35, H + 2.45, -.55], .62, .62, { kolor: [.72, .42, .32], kolej: 0, gora: [1, 0, 0], ...G }).belka([1.35, H + 2.45, -.55], [1.35, H + 2.55, -.55], .78, .78, { kolor: [.5, .5, .5], gora: [1, 0, 0], ...G })
  return m
}
