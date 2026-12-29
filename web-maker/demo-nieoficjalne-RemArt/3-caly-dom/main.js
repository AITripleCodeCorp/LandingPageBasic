import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/remart.js'
import { domPrzekroj, POKOJE } from '../../src/firmy/remart-rysunki.js'

const $ = (s) => document.querySelector(s), svg = $('[data-dom]'), klucze = ['poddasza', 'zabudowa', 'lazienki', 'natrysk', 'nowe']
svg.innerHTML = domPrzekroj()
$('[data-lista]').innerHTML = klucze.map((k) => `<li><button type="button" data-k="${k}">${bezSierot(uslugi[k][0])}</button><p>${bezSierot(uslugi[k][1])}</p></li>`).join('')
wspolne(firma)

const CALY = [-60, 0, 1420, 1000]; let teraz = [...CALY], id
function kadr(cel) {
  cancelAnimationFrame(id); const od = [...teraz], t0 = performance.now(), czas = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 900
  const krok = (t) => { const f = Math.min(1, Math.max(0, (t - t0) / czas)), s = f < .5 ? 4 * f ** 3 : 1 - (2 - 2 * f) ** 3 / 2; teraz = od.map((v, i) => v + (cel[i] - v) * s); svg.setAttribute('viewBox', teraz.join(' ')); if (f < 1) id = requestAnimationFrame(krok) }
  id = requestAnimationFrame(krok)
}
function zapal(k) {
  document.querySelectorAll('[data-pokoj]').forEach((g) => g.classList.toggle('swieci', !k || g.dataset.pokoj === k))
  document.querySelectorAll('[data-k]').forEach((b) => { b.setAttribute('aria-expanded', b.dataset.k === k); b.parentElement.classList.toggle('teraz', b.dataset.k === k) })
  $('[data-calosc]').hidden = !k
  if (!k) return kadr(CALY)
  const [x, y, w] = POKOJE[k], W = w * 1.35, H = W * CALY[3] / CALY[2], h = k === 'poddasza' ? 400 : 230; kadr([x + w / 2 - W / 2, y + h / 2 - H / 2, W, H])
}
document.addEventListener('click', (e) => { const k = e.target.closest('[data-k]')?.dataset.k ?? e.target.closest('[data-pokoj]')?.dataset.pokoj; if (k) zapal(document.querySelector(`[data-k=${k}][aria-expanded=true]`) ? null : k); if (e.target.closest('[data-calosc]')) zapal(null) })
zapal(null)
