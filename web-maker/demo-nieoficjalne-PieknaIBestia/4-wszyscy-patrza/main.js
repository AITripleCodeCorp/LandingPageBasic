import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, obraz, typografia } from '../../src/strona.js'
import { firma, pakiety, rozmiary } from '../../src/firmy/piekna.js'
import { ceny, od, pasek } from '../../src/firmy/piekna-strona.js'

// Każde pole rzędu ma trzy portrety: gdy kursor jest z lewej, na wprost i z prawej. „start” patrzy na środek.
const POLA = [
  { start: 'prawo-bialy-pies', lewo: 'wprost-pies-fotel', wprost: 'wprost-pies-fotel', prawo: 'prawo-bialy-pies' },
  { start: 'prawo-foksterier', lewo: 'wprost-husky', wprost: 'wprost-husky', prawo: 'prawo-foksterier' },
  { start: 'wprost-czarny-spaniel', lewo: 'lewo-samojed-okno', wprost: 'wprost-czarny-spaniel', prawo: 'prawo-owczarek' },
  { start: 'lewo-buldozek', lewo: 'lewo-buldozek', wprost: 'wprost-maltanczyk', prawo: 'wprost-maltanczyk' },
  { start: 'lewo-samojed-drzwi', lewo: 'lewo-samojed-drzwi', wprost: 'wprost-york', prawo: 'wprost-york' },
]
const rzad = $('[data-rzad]'), pola = $$('.pole', rzad), PRZERWA = 180

function patrz() {
  const stan = POLA.map((p) => ({ teraz: p.start, chce: p.start, kiedy: 0, zegar: 0 }))
  pola.forEach((e, i) => {
    $('img', e).dataset.kto = POLA[i].start
    new Set(Object.values(POLA[i])).forEach((k) => {
      if (k === POLA[i].start) return
      const z = new Image(); z.alt = ''; z.dataset.kto = k; z.src = obraz(`piekna/oczy-${k}.webp`); e.append(z)
    })
    $$('img', e).forEach((z) => { z.hidden = z.dataset.kto !== POLA[i].start })
  })
  const zmien = (i, kto) => {
    const s = stan[i]; s.chce = kto
    if (s.zegar || kto === s.teraz) return
    s.zegar = setTimeout(() => {
      s.zegar = 0
      const nowy = $(`[data-kto="${s.chce}"]`, pola[i])
      if (s.chce === s.teraz || !nowy.complete) return
      s.teraz = s.chce; s.kiedy = performance.now()
      $$('img', pola[i]).forEach((z) => { z.hidden = z !== nowy })
    }, Math.max(0, s.kiedy + PRZERWA - performance.now()))
  }
  const naSrodek = () => POLA.forEach((p, i) => zmien(i, p.start))
  const naPunkt = (x) => pola.forEach((e, i) => { const r = e.getBoundingClientRect(); zmien(i, POLA[i][x < r.left ? 'lewo' : x > r.right ? 'prawo' : 'wprost']) })
  const cta = $('.start .puls')
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || rzad.getBoundingClientRect().bottom < 0) return; cta.contains(e.target) ? naSrodek() : naPunkt(e.clientX) }, { passive: true })
  document.documentElement.addEventListener('pointerleave', naSrodek)
  cta.addEventListener('focus', naSrodek)
  // Dotyk: wybrany portret patrzy na Ciebie, a pozostałe w jego stronę
  rzad.addEventListener('click', (e) => {
    const n = pola.indexOf(e.target.closest('.pole')); if (n < 0) return
    const srodek = (p) => { const r = p.getBoundingClientRect(); return r.left + r.width / 2 }, x = srodek(pola[n])
    pola.forEach((p, i) => zmien(i, POLA[i][i === n ? 'wprost' : x < srodek(p) ? 'lewo' : 'prawo']))
  })
}
if (!bezRuchu.matches) document.readyState === 'complete' ? patrz() : addEventListener('load', patrz)

// Cennik według wagi
const NAZWY = Object.keys(pakiety)
$('[data-cennik]').innerHTML = `
  <fieldset class="wagi"><legend>Waga psa</legend>${rozmiary.map((r, i) => `<label><input type="radio" name="waga" value="${i}"${i ? '' : ' checked'}><span>${r.waga}</span></label>`).join('')}</fieldset>
  <div class="panel" aria-live="polite"></div><dl class="pakiety">${NAZWY.map((n) => `<div><dt>${n}</dt><dd>${pakiety[n]}</dd></div>`).join('')}</dl>`
const pokaz = (i) => {
  const r = rozmiary[i]
  $('.panel').innerHTML = `<p><strong>${r.nazwa}</strong>, ${r.waga}. Na przykład ${r.rasy}.</p><table><thead><tr><th scope="col">Usługa</th>${NAZWY.map((n) => `<th scope="col">${n}</th>`).join('')}</tr></thead><tbody>${r.zabiegi.map((z) => `<tr><th scope="row">${z.nazwa}</th>${NAZWY.map((_, k) => `<td>${z.ceny[k] ? `${od(z.ceny[k])}<small>${z.czas[k]}</small>` : 'zapytaj'}</td>`).join('')}</tr>`).join('')}</tbody></table>`
  typografia($('.panel'))
}
$$('[name=waga]').forEach((r) => r.addEventListener('change', () => pokaz(+r.value)))
pokaz(0)

ceny(); wspolne(firma); pasek()
menu(); typografia()
