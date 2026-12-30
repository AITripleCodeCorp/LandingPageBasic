import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia, wejscia } from '../../src/strona.js'
import { firma, pakiety, rozmiary } from '../../src/firmy/piekna.js'
import { ceny, od, pasek } from '../../src/firmy/piekna-strona.js'

const USLUGI = ['Strzyżenie', 'Trymowanie', 'Wyczesywanie'], NAZWY = Object.keys(pakiety)
$('[data-cennik]').innerHTML = `
  <fieldset class="pakiet"><legend class="ukryte">Pakiet</legend>${NAZWY.map((n, i) => `<label><input type="radio" name="pakiet" value="${i}"${i ? '' : ' checked'}><span>${n}</span></label>`).join('')}</fieldset>
  <p class="zawiera" aria-live="polite"></p>
  <table><thead><tr><th scope="col">Pies</th>${USLUGI.map((u) => `<th scope="col">${u}</th>`).join('')}</tr></thead><tbody></tbody></table>`
const pokaz = (i) => {
  $('.zawiera').textContent = pakiety[NAZWY[i]]
  $('tbody').innerHTML = rozmiary.map((r) => `<tr><th scope="row"><b>${r.nazwa}</b> <span>${r.waga}</span><small>${r.rasy}</small></th>${USLUGI.map((u) => {
    const z = r.zabiegi.find((x) => x.nazwa === u)
    return z ? `<td data-u="${u}">${z.ceny[i] ? `<div>${od(z.ceny[i])}<small>${z.czas[i]}</small></div>` : '<div>zapytaj</div>'}</td>` : '<td class="brak"><span aria-hidden="true">–</span><span class="ukryte">nie ma w ofercie</span></td>'
  }).join('')}</tr>`).join('')
  typografia($('[data-cennik]'))
}
$$('[name=pakiet]').forEach((r) => r.addEventListener('change', () => pokaz(+r.value)))
pokaz(0)

ceny(); wspolne(firma); pasek()
menu(); powieksz(); wejscia('.trzy', 0.35); typografia()
