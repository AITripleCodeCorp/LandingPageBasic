import { uslugi, pakiety, masaze, opinie } from '../../src/bialecki.js'
import { pasekOpinii } from '../../src/pasek-opinii.js'
const $ = (s) => document.querySelector(s)
const lista = [...uslugi].sort((a, b) => a.czas - b.czas || a.cena - b.cena)
const czasy = [...new Set(lista.map((u) => u.czas))]
const max = Math.max(...czasy)

$('[data-minuty]').innerHTML = czasy.map((c) => `<label><input type="radio" name="czas" value="${c}" ${c === 60 ? 'checked' : ''}><span>${c}<span class="ukryte"> minut</span></span></label>`).join('') + '<span class="jedn" aria-hidden="true">minut</span>'
$('[data-os]').innerHTML = lista.map((u) => `<li data-czas="${u.czas}" style="--w:${u.czas / max}"><span class="pas" aria-hidden="true"></span><span class="n">${u.nazwa}</span><span class="m">${u.czas} min</span><span class="c">${u.cena} zł</span></li>`).join('')

function ustaw(czas) {
  let n = 0
  document.querySelectorAll('[data-os] li').forEach((li) => {
    const ok = Number(li.dataset.czas) <= czas
    li.classList.toggle('ok', ok)
    if (ok) n++
  })
  const slowo = n === 1 ? 'masaż' : n % 10 >= 2 && n % 10 <= 4 && (n < 12 || n > 14) ? 'masaże' : 'masaży'
  $('[data-ile]').textContent = `W ${czas} minut zmieścisz ${n} ${slowo} z ${lista.length}.`
}
$('[data-minuty]').addEventListener('change', (e) => ustaw(Number(e.target.value)))
ustaw(60)

$('[data-pakiety]').innerHTML = pakiety.map((p) => `<li><span>${masaze(p.ile)} ${p.co}</span><span>${p.czas} min</span><span>${p.cena} zł</span></li>`).join('')

pasekOpinii($('#opinie'), opinie)
