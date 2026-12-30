import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, USLUGI, REALIZACJE, img, duze } from '../../src/remart/dane.js'

$('.uslugi ul').innerHTML = USLUGI.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')
$('.filtry').innerHTML = REALIZACJE.map((r) => `<button type="button" data-id="${r.id}">${r.nazwa}</button>`).join('')
// Wszystkie zdjęcia są w HTML od razu, filtr tylko pokazuje wybraną realizację
$('.siatka').innerHTML = REALIZACJE.map((r) => `<div data-r="${r.id}">${r.foto.slice(0, 7).map(([n, p]) => `<figure>${duze(n, p)}<figcaption>${p}</figcaption></figure>`).join('')}</div>`).join('')
const wybierz = (id) => {
  $$('.filtry button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === id))
  $$('.siatka > div').forEach((d) => { d.hidden = d.dataset.r !== id })
  $('.opis').textContent = REALIZACJE.find((r) => r.id === id).opis
}
$('.filtry').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { wybierz(b.dataset.id); typografia($('.opis')) } })
wybierz('kamien')

wspolne(firma); menu(); powieksz(); typografia()
