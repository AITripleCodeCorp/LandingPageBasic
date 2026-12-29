import { wspolne } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/drewalt.js'
import { wiata, zMeblami } from '../../src/firmy/drewalt-bryly.js'
import { rysownik } from '../../src/bryly.js'

const $ = (s) => document.querySelector(s)
$('[data-uslugi]').innerHTML = uslugi.map((u) => `<li>${u}</li>`).join('')
wspolne(firma)

const m = zMeblami(wiata({ d: 5.4, s: 3.7 }))
;[[-6.6, -5.5, 2.5], [-10.5, -8, 3.1], [-5.2, -9, 2.9], [6.6, -7.5, 5.6], [9.4, -5, 4.8], [11.5, -9, 7], [2.5, -11, 6], [-14, -6, 2.4], [15, -7, 6], [-1.6, -13, 5], [-18, -11, 3.6], [19, -12, 8.4]].forEach((d) => m.swierk(...d))
const plotno = $('[data-scena]'), rysuj = rysownik(plotno, m, { zasieg: [13, 34] }), sekcja = $('[data-pogoda]')
// Słońce świeci z boku. W deszcz i śnieg światło idzie z góry, więc suche zostaje to, co pod dachem.
const POGODA = {
  slonce: { tytul: 'Słońce? Siedzisz w&nbsp;cieniu.', slonce: [.5, .8, .5], otoczenie: [.66, .68, .74], blask: [.62, .55, .4], ziemia: [.6, .77, .36], cien: [.55, .62, .66], snieg: 0, deszcz: 0 },
  deszcz: { tytul: 'Deszcz? Siedzisz dalej.', slonce: [.1, 1, .12], otoczenie: [.62, .67, .74], blask: [.2, .21, .22], ziemia: [.37, .5, .33], cien: [.86, .86, .84], snieg: 0, deszcz: 1, opady: 'deszcz' },
  snieg: { tytul: 'Śnieg? Stół jest suchy.', slonce: [.1, 1, .12], otoczenie: [.7, .73, .82], blask: [.34, .33, .32], ziemia: [.62, .62, .5], cien: [.84, .85, .9], snieg: 1, deszcz: 0, opady: 'snieg' },
}
const LICZBY = ['slonce', 'otoczenie', 'blask', 'ziemia', 'cien', 'snieg', 'deszcz'], spokoj = matchMedia('(prefers-reduced-motion: reduce)')
const mix = (a, b, t) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * t) : a + (b - a) * t)
let cel = POGODA.slonce, teraz = { ...cel }, skad = cel, start = -1e4, widac = true, petla = 0
function klatka(t) {
  petla = 0
  const p = spokoj.matches ? 1 : Math.min(1, (t - start) / 900), k = p * p * (3 - 2 * p), W = plotno.clientWidth, H = plotno.clientHeight, waski = W < 800
  LICZBY.forEach((n) => { teraz[n] = mix(skad[n], cel[n], k) })
  rysuj({ ...teraz, opady: p > .25 ? cel.opady : 0, czas: spokoj.matches ? 2 : t / 1000, obrot: waski ? .5 : .36, nachylenie: .085, odleglosc: waski ? 13.8 * Math.max(1, .82 / (W / H)) : 12.4, cel: [0, 1.5, 0], przesun: waski ? [0, -.2] : [.3, -.3], kat: 32, kreska: .8 })
  if ((p < 1 || (cel.opady && !spokoj.matches)) && widac) petla = requestAnimationFrame(klatka)
}
const popros = () => { if (!petla) petla = requestAnimationFrame(klatka) }
function zmien(n) {
  skad = { ...teraz }; cel = POGODA[n]; start = performance.now(); sekcja.dataset.pogoda = n; $('[data-tytul]').innerHTML = cel.tytul
  document.querySelectorAll('[data-zmien]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.zmien === n)); if (rysuj) popros()
}
document.querySelectorAll('[data-zmien]').forEach((b) => b.addEventListener('click', () => zmien(b.dataset.zmien)))
if (rysuj) { addEventListener('resize', popros); new IntersectionObserver(([e]) => { widac = e.isIntersecting; if (widac) popros() }).observe(plotno); popros() }
