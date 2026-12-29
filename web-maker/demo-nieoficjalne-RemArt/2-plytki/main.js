import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/remart.js'
import { lazienka, plytki, WZORY, KOLORY, FUGI } from '../../src/firmy/remart-rysunki.js'

const $ = (s) => document.querySelector(s), stan = { wzor: 'cegielka', kolor: 'zielen', fuga: 'jasna' }
$('[data-wzory]').innerHTML = Object.entries(WZORY).map(([k, n]) => `<button type="button" data-wzor="${k}"><svg viewBox="0 0 120 80" aria-hidden="true"></svg>${n}</button>`).join('')
$('[data-kolory]').innerHTML = Object.entries(KOLORY).map(([k, [n, c]]) => `<button type="button" data-kolor="${k}" aria-label="${n}" title="${n}" style="--k: ${c}"></button>`).join('')
$('[data-fugi]').innerHTML = `<span>Fuga</span>${Object.entries(FUGI).map(([k, [n]]) => `<button type="button" data-fuga="${k}">${n}</button>`).join('')}`
$('[data-uslugi]').innerHTML = Object.entries(uslugi).filter(([k]) => k !== 'lazienki').map(([, [a, b]]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

function pokaz() {
  $('[data-lazienka]').innerHTML = lazienka(stan)
  document.querySelectorAll('[data-wzor]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.wzor === stan.wzor); b.firstChild.innerHTML = `<rect width="120" height="80" fill="${FUGI[stan.fuga][1]}"/>${plytki(b.dataset.wzor, stan.kolor, 0, 0, 120, 80, .3)}` })
  for (const p of ['kolor', 'fuga']) document.querySelectorAll(`[data-${p}]`).forEach((b) => b.setAttribute('aria-pressed', b.dataset[p] === stan[p]))
}
$('.panel').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { Object.assign(stan, b.dataset); pokaz() } })
pokaz()
