import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, KUCHNIE, OFERTA, KROKI, BLATY, fronty, marki, img, duze } from '../../src/awin/dane.js'

const GRUPY = [['Wszystkie', () => true], ['Białe', (k) => k.front === 'bialy'], ['Kremowe', (k) => k.front === 'kremowy'], ['Czarne i szare', (k) => ['czarny', 'szary'].includes(k.front)], ['Z drewnianym blatem', (k) => k.blat.includes('drewno')], ['Czerwona', (k) => k.front === 'czerwony']]
$('.filtry').innerHTML = GRUPY.map(([n], i) => `<button type="button" data-i="${i}">${n}</button>`).join('')
$('.siatka').innerHTML = KUCHNIE.map((k) => `<article data-id="${k.id}">${duze(k.foto[0][0], `${k.nazwa}. ${k.foto[0][1]}`)}<div class="male">${k.foto.slice(1, 4).map(([n, p]) => duze(n, `${k.nazwa}. ${p}`)).join('')}</div><h3>${k.nazwa}</h3><p>${k.opis}</p></article>`).join('')
const filtr = (i) => {
  $$('.filtry button').forEach((b, j) => b.setAttribute('aria-pressed', i === j))
  $$('.siatka article').forEach((a, j) => { a.hidden = !GRUPY[i][1](KUCHNIE[j]) })
}
$('.filtry').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) filtr(+b.dataset.i) })
filtr(0)
$('.oferta').innerHTML = OFERTA.filter((x) => x[2]).map(([n, o, z]) => `<article>${img(z)}<h3>${n}</h3><p>${o}</p></article>`).join('')
$('.jak ol').innerHTML = KROKI.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')
$('.fronty').textContent = fronty.join(', '); $('.blaty').textContent = BLATY.join(', '); $('.marki').textContent = marki.join(', ')

wspolne(firma); menu(); powieksz(); typografia()
