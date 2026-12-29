import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/gardens.js'
import { przekroj, PUNKTY } from '../../src/firmy/gardens-przekroj.js'

const $ = (s) => document.querySelector(s), klucze = Object.keys(PUNKTY), svg = $('[data-przekroj]')
svg.innerHTML = przekroj()
$('[data-punkty]').innerHTML = klucze.map((k) => `<button type="button" data-k="${k}" aria-label="${PUNKTY[k].nazwa}"></button>`).join('')
$('[data-uslugi]').innerHTML = Object.entries(uslugi).filter(([k]) => !['fundamenty', 'nawadnianie', 'krety', 'odwodnienie', 'skarpy'].includes(k)).map(([, [a, b]]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

// Na telefonie rysunek przesuwa się tak, żeby wybrany punkt był na środku
let x0 = 0, cel = 0, id, wybrany = 'krety'
const wasko = () => svg.clientWidth < svg.clientHeight * 1.2
function kadr(x) { x0 = x; const w = wasko() ? 1000 * svg.clientWidth / svg.clientHeight : 1600; svg.setAttribute('viewBox', wasko() ? `${x} 0 ${w} 1000` : '0 0 1600 1000'); ustaw() }
function ustaw() { const m = svg.getScreenCTM(), r = svg.parentElement.getBoundingClientRect(); document.querySelectorAll('[data-k]').forEach((b) => { const p = PUNKTY[b.dataset.k]; b.style.translate = `${m.a * p.x + m.e - r.left}px ${m.d * p.y + m.f - r.top}px` }) }
function wybierz(k, odRazu) {
  wybrany = k; const p = PUNKTY[k], i = klucze.indexOf(k)
  document.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === k))
  $('[data-opis]').innerHTML = `<h2>${bezSierot(p.nazwa)}</h2><p>${bezSierot(p.opis)}</p><button type="button" data-nast="${klucze[(i + 1) % klucze.length]}">Dalej: ${PUNKTY[klucze[(i + 1) % klucze.length]].nazwa.toLowerCase()}</button>`
  const w = 1000 * svg.clientWidth / svg.clientHeight; cel = wasko() ? Math.max(0, Math.min(1600 - w, p.x - w / 2)) : 0
  cancelAnimationFrame(id); if (odRazu || !wasko()) return kadr(cel)
  const krok = () => { kadr(x0 + (cel - x0) * .14); if (Math.abs(cel - x0) > .5) id = requestAnimationFrame(krok) }; krok()
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-k], [data-nast]'); if (b) { const nast = b.dataset.nast; wybierz(nast ?? b.dataset.k); if (nast) $('[data-nast]').focus({ preventScroll: true }) } })
addEventListener('resize', () => wybierz(wybrany, true)); wybierz('krety', true)
