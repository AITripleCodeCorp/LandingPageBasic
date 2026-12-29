import { grupy, pakiety, masaze, pierwsza, opinie } from '../../src/bialecki.js'
import { pasekOpinii } from '../../src/pasek-opinii.js'
const $ = (s) => document.querySelector(s)

$('[data-cennik]').innerHTML = grupy.map((g) => `
  <section class="grupa"><h3>${g.nazwa}</h3><ul>${g.uslugi.map((u) => `
    <li><div><h4>${u.nazwa}</h4><p>${u.opis}</p></div><span class="min">${u.czas} min</span><span class="cena"><s hidden><span class="ukryte">zamiast </span>${u.cena}</s> <b data-cena="${u.cena}">${u.cena}</b> zł</span></li>`).join('')}</ul></section>`).join('')

$('[data-rabat]').addEventListener('change', (e) => {
  const on = e.target.checked
  document.querySelectorAll('[data-cena]').forEach((b) => {
    const c = Number(b.dataset.cena)
    b.textContent = on ? pierwsza(c) : c
    b.previousElementSibling.hidden = !on
  })
  $('[data-cennik]').classList.toggle('taniej', on)
})

$('[data-pakiety]').innerHTML = pakiety.map((p) => `<li><span>${masaze(p.ile)} ${p.co}</span><span>${p.czas} min</span><span>${p.cena} zł</span></li>`).join('')

pasekOpinii($('#opinie'), opinie)
