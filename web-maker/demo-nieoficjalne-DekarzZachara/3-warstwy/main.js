import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/zachara.js'

const $ = (s) => document.querySelector(s)
$('[data-uslugi]').innerHTML = Object.values(uslugi).map(([a, b]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

const WARSTWY = [['Krokwie', 'To szkielet dachu. Trzymają wszystko, co leży wyżej, a zimą także śnieg.'], ['Membrana', 'Zatrzymuje wodę, która przedostanie się pod dachówkę, i odprowadza ją do rynny.'], ['Łaty', 'Na nich wiszą dachówki. Dzięki szczelinie pod spodem drewno wysycha.'], ['Dachówka', 'Chroni dom przed deszczem i wiatrem. Zamiast niej można położyć blachę.']]
// Połać 6 × 5 w rzucie ukośnym: u wzdłuż okapu, v w górę dachu, h w górę od połaci
const p = (u, v, h) => `${(500 + (u - 3) * 92 + (v - 2.5) * 66).toFixed(1)} ${(560 + (u - 3) * 38 - (v - 2.5) * 74 - h * 100).toFixed(1)}`
const plat = (pp, k) => `<path d="M${pp.join('L')}Z" class="${k}"/>`
const klocek = (u0, u1, v0, v1, h0, h1) => plat([p(u0, v0, h1), p(u1, v0, h1), p(u1, v1, h1), p(u0, v1, h1)], 'gora') + plat([p(u0, v0, h0), p(u1, v0, h0), p(u1, v0, h1), p(u0, v0, h1)], 'przod') + plat([p(u1, v0, h0), p(u1, v1, h0), p(u1, v1, h1), p(u1, v0, h1)], 'bok')
const rysuj = [
  (h) => Array.from({ length: 7 }, (_, i) => klocek(i * .97, i * .97 + .18, -.35, 5.2, h, h + .34)).join('') + klocek(-.1, 6.1, 5.2, 5.35, h, h + .34),
  (h) => plat([p(0, 0, h), p(6, 0, h), p(6, 5, h), p(0, 5, h)], 'gora') + [1.25, 2.5, 3.75].map((v) => `<path d="M${p(0, v, h)}L${p(6, v, h)}" class="kres"/>`).join(''),
  (h) => Array.from({ length: 7 }, (_, i) => klocek(i * .97 + .04, i * .97 + .14, 0, 5, h, h + .08)).join('') + Array.from({ length: 10 }, (_, i) => klocek(0, 6, 4.8 - i * .52, 4.92 - i * .52, h + .08, h + .17)).join(''),
  (h) => Array.from({ length: 9 }, (_, r) => 8 - r).map((r) => Array.from({ length: 12 }, (_, i) => { const u = i * .5, v = r * .56, a = h + .13, b = h + .02; return `<path d="M${p(u, v + .62, b)}L${p(u + .48, v + .62, b)}L${p(u + .48, v + .1, a)}Q${p(u + .46, v - .06, a)} ${p(u + .24, v - .07, a)}Q${p(u + .02, v - .06, a)} ${p(u, v + .1, a)}Z" class="gora"/>` }).join('')).join(''),
]
const suwak = $('[data-suwak]'); let wybrana = 3
function pokaz() {
  const s = suwak.value / 100, h = [-1.3, -.9, -.82, -.62].map((v, i) => v + [-1.25, -.25, .85, 2.1][i] * s)
  $('[data-rysunek]').innerHTML = rysuj.map((f, i) => `<g data-w="${i}" class="${i === wybrana ? 'teraz' : ''}">${f(h[i])}</g>`).join('') + (s > .3 ? h.map((v, i) => { const [x, y] = p(6, 1.5, v + .1).split(' '); return `<g class="nr ${i === wybrana ? 'teraz' : ''}" data-w="${i}" opacity="${Math.min(1, (s - .3) * 5)}"><path d="M${x} ${y}H985"/><circle cx="1010" cy="${y}" r="24"/><text x="1010" y="${+y + 9}">${i + 1}</text></g>` }).join('') : '')
}
function wybierz(i) { wybrana = i; $('[data-opis]').innerHTML = `<div class="nazwy">${WARSTWY.map(([n], k) => `<button type="button" data-w="${k}" aria-pressed="${k === i}">${k + 1}. ${n}</button>`).reverse().join('')}</div><p>${bezSierot(WARSTWY[i][1])}</p>`; pokaz() }
$('.warstwy').addEventListener('click', (e) => { const w = e.target.closest('[data-w]'); if (w) { const przycisk = e.target.closest('button'); wybierz(+w.dataset.w); if (przycisk) $(`button[data-w="${wybrana}"]`).focus() } })
suwak.addEventListener('input', pokaz); wybierz(3)
