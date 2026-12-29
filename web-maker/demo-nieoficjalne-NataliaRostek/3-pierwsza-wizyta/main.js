import { wspolne } from '../../src/firma.js'
import { firma, obszary } from '../../src/firmy/rostek.js'

const $ = (s) => document.querySelector(s)
$('[data-zakres]').textContent = [...obszary.flatMap((o) => o.lista), 'wady rozwojowe', 'wcześniactwo'].join(', ') + '.'
wspolne(firma)

// Tarcza: 60 minut na pełnym kole. Pełny kolor to czas pewny, kreskowanie to czas, o który wizyta może się wydłużyć.
const punkt = (min, r) => { const k = (min / 60) * 2 * Math.PI; return `${(Math.sin(k) * r).toFixed(1)} ${(-Math.cos(k) * r).toFixed(1)}` }
const luk = (od, do_, r1 = 118, r2 = 226) => `M${punkt(od, r2)}A${r2} ${r2} 0 ${do_ - od > 30 ? 1 : 0} 1 ${punkt(do_, r2)}L${punkt(do_, r1)}A${r1} ${r1} 0 ${do_ - od > 30 ? 1 : 0} 0 ${punkt(od, r1)}Z`
$('[data-podzialka]').innerHTML = Array.from({ length: 60 }, (_, i) => `<path d="M${punkt(i, i % 5 ? 262 : 240)}L${punkt(i, 280)}" stroke="#12161a" stroke-width="${i % 5 ? 4 : 13}"/>`).join('')

// Stan tarczy przy każdym kroku: minuty pewne, minuty najdłuższej wizyty, podpis
const STANY = [[40, 50, 'Pierwsza wizyta: <br>40–50&nbsp;min'], [0, 0, ''], [40, 50, 'Pierwsza wizyta: <br>40–50&nbsp;min'], [40, 50, 'Pierwsza wizyta: <br>40–50&nbsp;min'], [40, 50, 'Pierwsza wizyta: <br>40–50&nbsp;min'], [40, 60, 'Kolejne wizyty: <br>40–60&nbsp;min']]
const bezRuchu = matchMedia('(prefers-reduced-motion: reduce)').matches
let teraz = [0, 0], klatka
function rysuj([a, b]) {
  $('[data-pewne]').setAttribute('d', a > .2 ? luk(0, a) : '')
  $('[data-moze]').setAttribute('d', b - a > .2 ? luk(a, Math.min(b, 59.99)) : '')
  $('[data-wskazowka]').setAttribute('transform', `rotate(${b * 6})`)
}
function ustaw(i) {
  const [a, b, podpis] = STANY[i]
  document.querySelectorAll('.krok').forEach((k, n) => k.classList.toggle('teraz', n === i))
  $('[data-podpis]').innerHTML = podpis
  cancelAnimationFrame(klatka)
  if (bezRuchu) return rysuj(teraz = [a, b])
  const start = performance.now(), z = teraz
  const krok = (t) => { const p = Math.min(1, (t - start) / 900), e = 1 - (1 - p) ** 3; rysuj(teraz = [z[0] + (a - z[0]) * e, z[1] + (b - z[1]) * e]); if (p < 1) klatka = requestAnimationFrame(krok) }
  klatka = requestAnimationFrame(krok)
}
// Aktywny jest krok, który przecina linię w połowie okna (na telefonie niżej, bo tarcza stoi u góry)
const linia = matchMedia('(max-width: 800px)').matches ? '-68% 0px -31% 0px' : '-50% 0px -49% 0px'
const io = new IntersectionObserver((w) => w.forEach((e) => e.isIntersecting && ustaw(+e.target.dataset.krok)), { rootMargin: linia })
document.querySelectorAll('.krok').forEach((k) => io.observe(k))
ustaw(0)
