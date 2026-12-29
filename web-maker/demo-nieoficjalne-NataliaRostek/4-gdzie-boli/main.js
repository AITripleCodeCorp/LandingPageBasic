import { wspolne, bezSierot, link } from '../../src/firma.js'
import { firma, obszary, metody } from '../../src/firmy/rostek.js'

const $ = (s) => document.querySelector(s)
$('[data-metody]').textContent = metody.join(', ')
$('[data-lista]').innerHTML = obszary.map((o) => `<button type="button" data-o="${o.id}">${o.nazwa}</button>`).join('')

// Ten sam wybór z listy (klawiatura, czytnik) i z manekina (mysz, palec)
function wybierz(id) {
  const o = obszary.find((x) => x.id === id)
  document.querySelectorAll('[data-lista] button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.o === id))
  document.querySelectorAll('[data-manekin] g').forEach((g) => g.classList.toggle('wybrane', id === 'cale' || g.dataset.o === id))
  $('[data-wynik]').innerHTML = `<h2>${o.nazwa}</h2><ul>${o.lista.map((t) => `<li>${bezSierot(t)}</li>`).join('')}</ul>${link(firma.cta.tekst, firma.cta.href, 'btn')}`
}
for (const gdzie of ['[data-lista]', '[data-manekin]']) $(gdzie).addEventListener('click', (e) => { const el = e.target.closest('[data-o]'); if (el) wybierz(el.dataset.o) })
wspolne(firma)
wybierz('kregoslup')
