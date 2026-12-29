import { wspolne, bezSierot, link } from '../../src/firma.js'
import { firma, rozmiary, pakiety, szczeniak, koty } from '../../src/firmy/piekna.js'
import { rzad } from '../../src/firmy/piekna-psy.js'

const $ = (s) => document.querySelector(s)
const wiersz = ([a, zl, c]) => `<div><dt>${a}${c ? `<small>${c}</small>` : ''}</dt><dd>od ${zl}&nbsp;zł</dd></div>`
$('[data-psy]').innerHTML = rzad()
$('[data-pakiety]').innerHTML = Object.entries(pakiety).map(([n, t]) => `<div><dt>${n}</dt><dd>${bezSierot(t)}</dd></div>`).join('')
$('[data-szczeniak]').innerHTML = szczeniak.map(wiersz).join('')
$('[data-koty]').innerHTML = koty.map(wiersz).join('')
wspolne(firma)

const kg = $('#kg')
let teraz
function ustaw() {
  const v = +kg.value, r = rozmiary.find((x) => v <= x.do)
  $('[data-kg]').innerHTML = `${v}&nbsp;kg`
  kg.style.setProperty('--ile', `${((v - 1) / 49) * 100}%`)
  if (r === teraz) return
  teraz = r
  kg.setAttribute('aria-valuetext', `Pies ${r.nazwa.toLowerCase()}, ${r.waga}`)
  document.querySelectorAll('[data-pies]').forEach((p) => p.classList.toggle('wybrany', p.dataset.pies === r.id))
  const dwa = r.zabiegi[0].ceny.length > 1
  $('[data-wynik]').innerHTML = `<div><h2>${r.nazwa} pies, ${r.waga.replace(' kg', '&nbsp;kg')}</h2><p>Na przykład ${r.rasy}.</p>${link(firma.cta.tekst, firma.cta.href, 'btn')}<p class="mala">Cena końcowa zależy od stanu sierści.</p></div>
    <table><thead><tr><td></td>${dwa ? '<th scope="col">Standard</th><th scope="col">Premium</th>' : '<th scope="col">Cena</th>'}</tr></thead><tbody>${r.zabiegi.map((z) => `<tr><th scope="row">${z.nazwa}</th>${z.ceny.map((c, i) => `<td><b>od ${c}&nbsp;zł</b><small>${z.czas[i]}</small></td>`).join('')}</tr>`).join('')}</tbody></table>`
}
kg.addEventListener('input', ustaw)
$('[data-psy]').addEventListener('click', (e) => {
  const p = e.target.closest('[data-pies]'); if (!p) return
  kg.value = { mini: 4, maly: 8, sredni: 15, duzy: 28, olbrzym: 45 }[p.dataset.pies]; ustaw()
})
ustaw()
