// Kuchnia w 3D dla Awinu. otw 0–1 otwiera szafki, kolej belek odpowiada etapom: 1 dolne, 2 blat, 3 górne, 4 sprzęt. Metry.
import { model } from '../bryly.js'
const G = { drewno: false }, FRONT = [.2, .4, .38], KORPUS = [.93, .92, .89], DAB = [.8, .58, .36], METAL = [.75, .77, .78], CZERN = [.12, .13, .14]
export function kuchnia(otw = 0) {
  const m = model(), G0 = .6, Y = .1
  const pudlo = (x, y, w, h, d, kolej, kolor = KORPUS) => { // korpus bez frontu
    const g = .018; m.belka([x, y + g / 2, d / 2], [x + w, y + g / 2, d / 2], d, g, { kolor, kolej, ...G }).belka([x, y + h - g / 2, d / 2], [x + w, y + h - g / 2, d / 2], d, g, { kolor, kolej, ...G })
    for (const s of [x + g / 2, x + w - g / 2]) m.belka([s, y, d / 2], [s, y + h, d / 2], d, g, { kolor, kolej, gora: [1, 0, 0], ...G })
    m.belka([x, y + h / 2, .01], [x + w, y + h / 2, .01], h, .02, { kolor, kolej, gora: [0, 0, 1], ...G })
  }
  const uchwyt = (a, b, kolej) => m.belka(a, b, .018, .018, { kolor: METAL, kolej, ...G })
  /** Drzwiczki: strona 1 zawias z lewej, -1 z prawej */
  const drzwi = (x, y, w, h, d, strona, o, kolej, kolor = FRONT, drewno = false) => {
    const a = o * 1.75, zx = strona > 0 ? x : x + w, kx = zx + strona * Math.cos(a) * (w - .006), kz = d + Math.sin(a) * (w - .006), n = [-strona * Math.sin(a), 0, Math.cos(a)]
    m.belka([zx + strona * .003, y + h / 2, d + .01], [kx, y + h / 2, kz + .01], h - .006, .02, { kolor, kolej, gora: n, drewno })
    const p = [zx + (kx - zx) * .88 + n[0] * .03, 0, d + .01 + (kz - d) * .88 + n[2] * .03]; uchwyt([p[0], y + h * (y > 1 ? .08 : .62), p[2]], [p[0], y + h * (y > 1 ? .38 : .92), p[2]], kolej)
  }
  const szuflada = (x, y, w, h, o, kolej) => { const z = G0 + o * .42; m.belka([x + .003, y + h / 2, z + .01], [x + w - .003, y + h / 2, z + .01], h - .006, .02, { kolor: FRONT, kolej, gora: [0, 0, 1], ...G }); uchwyt([x + w * .3, y + h * .8, z + .04], [x + w * .7, y + h * .8, z + .04], kolej)
    if (o > .01) { m.belka([x + .02, y + .04, z - .27], [x + w - .02, y + .04, z - .27], .54, .015, { kolor: DAB, kolej }); for (const s of [x + .025, x + w - .025]) m.belka([s, y + h * .38, z - .54], [s, y + h * .38, z], h * .6, .015, { kolor: METAL, kolej, gora: [1, 0, 0], ...G }) } }
  const o = (i) => Math.min(1, Math.max(0, otw * 1.7 - i * .1))
  // ściana i podłoga
  m.belka([-2.6, .02, .9], [2.6, .02, .9], 2.1, .04, { kolor: [.86, .74, .58], ...G }).belka([-2.6, 1.35, -.05], [2.6, 1.35, -.05], 2.7, .1, { kolor: [1, .95, .84], gora: [0, 0, 1], ...G })
  // słupek z lodówką
  pudlo(-2.1, Y, .62, 2.2, G0, 1); drzwi(-2.1, Y, .62, .8, G0, 1, o(5) * .5, 1.2); drzwi(-2.1, Y + .8, .62, 1.4, G0, 1, o(6) * .8, 1.25)
  for (let i = 1; i < 5; i++) m.belka([-2.08, Y + .8 + i * .27, .3], [-1.5, Y + .8 + i * .27, .3], .5, .012, { kolor: [.8, .9, .93], kolej: 1.2, ...G })
  // dolne szafki
  const X = -1.48, S = .6; m.belka([X, .06, .27], [X + S * 6, .06, .27], .5, .1, { kolor: CZERN, kolej: 1, ...G })
  for (let i = 0; i < 6; i++) { const x = X + i * S, k = 1 + i * .06; pudlo(x, Y, S, .74, G0, k)
    if (i === 0 || i === 4) { szuflada(x, Y, S, .3, o(i + 1) * .7, k + .1); szuflada(x, Y + .3, S, .26, o(i) * .85, k + .1); szuflada(x, Y + .56, S, .18, o(i), k + .1) }
    else if (i === 2) { m.belka([x + .003, Y + .3, G0 + .01], [x + S - .003, Y + .3, G0 + .01], .59, .02, { kolor: CZERN, kolej: 4, gora: [0, 0, 1], ...G }).belka([x + .06, Y + .27, G0 + .024], [x + S - .06, Y + .27, G0 + .024], .34, .01, { kolor: [.36, .3, .26], kolej: 4, gora: [0, 0, 1], ...G }); uchwyt([x + .08, Y + .5, G0 + .05], [x + S - .08, Y + .5, G0 + .05], 4); m.belka([x + .003, Y + .67, G0 + .01], [x + S - .003, Y + .67, G0 + .01], .13, .02, { kolor: METAL, kolej: 4, gora: [0, 0, 1], ...G }) }
    else drzwi(x, Y, S, .74, G0, i % 2 ? 1 : -1, o(i) * .75, k + .1) }
  m.belka([X, .86, .315], [X + S * 6, .86, .315], .65, .04, { kolor: DAB, kolej: 2 })
  m.belka([X + S * 2 + .02, .884, .3], [X + S * 3 - .02, .884, .3], .5, .008, { kolor: CZERN, kolej: 4.1, ...G })
  for (const [a, b] of [[.18, .2], [.42, .2], [.18, .42], [.42, .42]]) m.belka([X + S * 2 + a - .07, .89, b], [X + S * 2 + a + .07, .89, b], .14, .003, { kolor: [.4, .42, .44], kolej: 4.12, ...G })
  m.belka([X + S * 4 + .06, .884, .32], [X + S * 5 - .06, .884, .32], .4, .008, { kolor: METAL, kolej: 4.1, ...G }).belka([X + S * 4.5, .88, .08], [X + S * 4.5, 1.18, .08], .03, .03, { kolor: CZERN, kolej: 4.15, gora: [1, 0, 0], ...G }).belka([X + S * 4.5, 1.17, .08], [X + S * 4.5, 1.17, .28], .03, .03, { kolor: CZERN, kolej: 4.15, ...G })
  // górne szafki i okap
  for (let i = 0; i < 6; i++) { const x = X + i * S, k = 3 + i * .06; if (i === 2) { m.belka([x + .05, 1.6, .2], [x + S - .05, 1.6, .2], .38, .06, { kolor: METAL, kolej: 4.2, ...G }).belka([x + S / 2, 1.62, .13], [x + S / 2, 2.3, .13], .26, .22, { kolor: METAL, kolej: 4.2, gora: [1, 0, 0], ...G }); continue }
    pudlo(x, 1.55, S, .75, .34, k); m.belka([x + .02, 1.92, .17], [x + S - .02, 1.92, .17], .3, .015, { kolor: KORPUS, kolej: k, ...G }); if (i > 3 || i < 2) drzwi(x, 1.55, S, .75, .34, i % 2 ? -1 : 1, o(i + 2) * .85, k + .1, DAB, true); else for (let t = 0; t < 4; t++) m.belka([x + .1 + t * .1, 1.57, .2], [x + .1 + t * .1, 1.72 + (t % 2) * .06, .2], .07, .07, { kolor: [[.85, .4, .25], [.95, .8, .5], [.4, .6, .55], [.95, .93, .9]][t], kolej: k + .3, ...G }) }
  return m
}
