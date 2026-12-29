import { grupy, pakiety, masaze, pierwsza, opinie } from '../../src/bialecki.js'
import { pasekOpinii } from '../../src/pasek-opinii.js'
const $ = (s) => document.querySelector(s)

$('[data-partie]').innerHTML = grupy.map((g, i) => `<label><input type="radio" name="partia" value="${g.id}" ${i ? '' : 'checked'}><span>${g.nazwa}</span></label>`).join('')

function pokaz(id) {
  const g = grupy.find((x) => x.id === id)
  $('[data-panel]').innerHTML = `<div class="tresc"><p class="dla">${g.dla}</p><ul>${g.uslugi.map((u) => `
    <li><h3>${u.nazwa}</h3><p>${u.opis}</p><span class="min">${u.czas} min</span><span class="cena">${u.cena} zł</span><span class="pierwsza">pierwsza wizyta ${pierwsza(u.cena)} zł</span></li>`).join('')}</ul></div>`
}
$('[data-partie]').addEventListener('change', (e) => pokaz(e.target.value))
pokaz(grupy[0].id)

$('[data-pakiety]').innerHTML = pakiety.map((p) => `<li><span>${masaze(p.ile)} ${p.co}</span><span>${p.czas} min</span><span>${p.cena} zł</span></li>`).join('')

pasekOpinii($('#opinie'), opinie)
