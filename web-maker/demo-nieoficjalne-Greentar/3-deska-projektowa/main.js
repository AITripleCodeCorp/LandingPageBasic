import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, PROJEKTY, ETAPY, img, duze } from '../../src/greentar/dane.js'

const ARKUSZE = [['projekt-8', 'Wymiary', 'Rysunek techniczny: odległości, ścieżki i nawierzchnie.'], ['projekt-7', 'Rośliny', 'Plan w kolorze z trawnikiem, drzewami i legendą.'], ['projekt-9', 'Widok z góry', 'Wizualizacja domu, podjazdu i ogrodu.']]
$('.arkusze').innerHTML = ARKUSZE.map(([, n, o], i) => `<button type="button" data-i="${i}"><b>${n}</b><span>${o}</span></button>`).join('')
$('.stol').innerHTML = ARKUSZE.map(([z, , o], i) => `<div class="arkusz" data-a="${i}">${duze(z, o)}</div>`).join('')
const wybierz = (n) => {
  $$('.arkusze button').forEach((b, i) => b.setAttribute('aria-pressed', i === n))
  // Wybrany arkusz leży na wierzchu, pozostałe wystają spod niego
  $$('.arkusz').forEach((a, i) => { const poz = (i - n + 3) % 3; a.dataset.poz = poz; a.inert = poz > 0 })
}
$('.arkusze').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) wybierz(+b.dataset.i) })
wybierz(1)
$('.plany').innerHTML = PROJEKTY.slice(1).map(([n, p]) => `<figure>${duze(n, p)}<figcaption>${p}</figcaption></figure>`).join('')
$('.budowa ol').innerHTML = ETAPY.map(([n, o, z]) => `<li>${img(z)}<h3>${n}</h3><p>${o}</p></li>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
