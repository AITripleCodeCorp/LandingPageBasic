import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/filbud.js'
import { domSkala, KRAN } from '../../src/firmy/filbud-pokoj.js'

const $ = (s) => document.querySelector(s)
// Przystanki: [suwak 0–1, szerokość widoku, środek x, y, przycisk, tytuł, opis]
const P = [[0, 42, KRAN[0] + 8, KRAN[1] + 3.5, 'Kran', 'Kran cieknie?', 'Wymienimy baterię.'], [.34, 290, 598, 412, 'Łazienka', 'Czas na łazienkę?', 'Zrobimy instalacje, ściany i podłogę.'], [.67, 560, 480, 400, 'Piętro', 'Wykańczasz mieszkanie?', 'Zajmiemy się ścianami, sufitami i podłogami.'], [1, 1250, 440, 270, 'Dom', 'Masz cały dom?', 'Wykończymy go od wylewki po malowanie.']]
$('[data-scena]').innerHTML = domSkala()
$('[data-przystanki]').innerHTML = P.map((p, i) => `<button type="button" data-i="${i}">${p[4]}</button>`).join('')
$('[data-uslugi]').innerHTML = Object.values(uslugi).map(([a, b]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

const svg = $('[data-scena]'), suwak = $('[data-suwak]'); let v = 0, cel = 0, id = 0, stan = -1
function pokaz() {
  const i = Math.min(P.length - 2, P.findLastIndex((p) => p[0] <= v)), a = P[i], b = P[i + 1], f = (v - a[0]) / (b[0] - a[0]), w = a[1] * (b[1] / a[1]) ** f, g = (w - a[1]) / (b[1] - a[1]) // środek przesuwa się razem ze skalą
  const pr = svg.clientWidth / svg.clientHeight, W = pr < 1 ? w * .8 : w, H = W / pr, waski = pr < 1, x = a[2] + (b[2] - a[2]) * g + (waski ? (500 - (a[2] + (b[2] - a[2]) * g)) * Math.max(0, v - .67) / .33 : 0), y = a[3] + (b[3] - a[3]) * g
  svg.setAttribute('viewBox', `${x - W * (waski ? .5 : .56)} ${y - H * (waski ? .62 : .56)} ${W} ${H}`)
  const n = Math.round(v * 3); if (n !== stan) { stan = n; $('[data-tytul]').innerHTML = bezSierot(P[n][5]); $('[data-pod]').innerHTML = bezSierot(P[n][6]); document.querySelectorAll('[data-i]').forEach((e) => e.setAttribute('aria-pressed', +e.dataset.i === n)); suwak.setAttribute('aria-valuetext', P[n][4]) }
}
function jedz() { cancelAnimationFrame(id); const k = () => { v += (cel - v) * .11; if (Math.abs(cel - v) < .0008) v = cel; pokaz(); if (v !== cel) id = requestAnimationFrame(k) }; if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v = cel; pokaz() } else k() }
suwak.addEventListener('input', () => { cel = suwak.value / 1000; jedz() })
$('[data-przystanki]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { cel = P[b.dataset.i][0]; suwak.value = cel * 1000; jedz() } })
addEventListener('resize', pokaz); pokaz()
