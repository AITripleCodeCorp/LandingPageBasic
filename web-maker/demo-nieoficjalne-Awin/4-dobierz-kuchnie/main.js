import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia, bezRuchu } from '../../src/strona.js'
import { firma, KUCHNIE, KROKI, BLATY, fronty, marki, img, src } from '../../src/awin/dane.js'

const FRONTY = [['bialy', 'Białe', '#fff'], ['kremowy', 'Kremowe', '#eddfbf'], ['szary', 'Szare', '#8d9498'], ['czarny', 'Czarne', '#17181a'], ['czerwony', 'Czerwone', '#b5121f'], ['drewno', 'Ciemne drewno', '#4b2113']]
const BLAT = [['drewno', 'Drewniany', '#a86a3c'], ['ciemny', 'Ciemny', '#2b2d30'], ['jasny', 'Jasny', '#ddd6ca']]
const pole = (gdzie, nazwa, lista) => $(gdzie).insertAdjacentHTML('beforeend', lista.map(([v, n, k]) => `<label><input type="radio" name="${nazwa}" value="${v}"><i style="--k:${k}"></i><span>${n}</span></label>`).join(''))
pole('.fronty', 'front', FRONTY); pole('.blaty', 'blat', BLAT)
const form = $('.ster')
let lista = [], nr = 0, zdj = 0
const pokaz = () => {
  const k = lista[nr], [n, p] = k.foto[zdj]
  $('.podglad').innerHTML = `<figure>${img(n, `${k.nazwa}. ${p}`, 'fetchpriority="high"')}<figcaption><h2>${k.nazwa}</h2><p>${k.opis}</p></figcaption></figure>
    <div class="miniatury">${k.foto.slice(0, 5).map(([m, o], i) => `<button type="button" data-zdj="${i}" aria-pressed="${i === zdj}" aria-label="${o}">${img(m, '')}</button>`).join('')}</div>
    ${lista.length > 1 ? `<div class="kolejne"><button type="button" data-ile="-1">Poprzednia</button><span>${nr + 1} z ${lista.length}</span><button type="button" data-ile="1">Następna kuchnia</button></div>` : ''}`
  typografia($('.podglad'))
}
const szukaj = (zmieniono) => {
  const f = form.front.value, mozna = BLAT.map((b) => b[0]).filter((b) => KUCHNIE.some((k) => k.front === f && k.blat.includes(b)))
  $$('[name=blat]').forEach((r) => { r.disabled = !mozna.includes(r.value) })
  if (!mozna.includes(form.blat.value)) form.blat.value = mozna[0]
  lista = KUCHNIE.filter((k) => k.front === f && k.blat.includes(form.blat.value)); nr = zdj = 0
  const n = lista.length
  $('.wynik').textContent = n === 1 ? 'W galerii mamy jedną taką kuchnię.' : `W galerii mamy ${n} ${n < 5 ? 'takie kuchnie' : 'takich kuchni'}.`
  pokaz()
}
form.addEventListener('change', szukaj); form.addEventListener('submit', (e) => e.preventDefault())
$('.podglad').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return
  const sel = b.dataset.zdj ? `[data-zdj="${b.dataset.zdj}"]` : `[data-ile="${b.dataset.ile}"]`
  if (b.dataset.zdj) zdj = +b.dataset.zdj; else { nr = (nr + +b.dataset.ile + lista.length) % lista.length; zdj = 0 }
  pokaz(); $(sel)?.focus({ preventScroll: true })
})
form.front.value = 'bialy'; form.blat.value = 'drewno'; szukaj()
for (const [g, l] of [['.l-fronty', fronty], ['.l-blaty', BLATY], ['.l-marki', marki]]) $(g).innerHTML = l.map((x) => `<li>${x}</li>`).join('')
$('.oferta ol').innerHTML = KROKI.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')

wspolne(firma); menu(); typografia()
