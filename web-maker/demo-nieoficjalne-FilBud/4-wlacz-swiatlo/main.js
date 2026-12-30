import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, uslugi as u } from '../../src/firmy/filbud.js'

const PRACE = [['Instalacje', u.instalacje[1]], ['Wylewki', u.wylewki[1]], ['Zabudowa i sufity', u.zabudowa[1]], ['Gładzie', u.gladzie[1]], ['Płytki i łazienka', u.lazienki[1]], ['Malowanie i tapety', u.malowanie[1]], ['Panele i listwy', u.panele[1]], ['Światło', 'Na końcu naciskasz włącznik.']]
const SKALA = { maly: ['Malowanie pokoju', 'Gładź', 'Tapeta', 'Wymiana baterii'], duzy: ['Mieszkanie', 'Dom od A do Z', 'Biuro', 'Garaż albo piwnica'] }

wspolne(firma, { pasek: false })
$('[data-prace]').innerHTML = PRACE.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')
const lista = (k) => { $('[data-lista]').innerHTML = SKALA[k].map((x) => `<li>${x}</li>`).join(''); $$('[data-skala]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.skala === k)) }
$$('[data-skala]').forEach((b) => b.addEventListener('click', () => lista(b.dataset.skala))); lista('maly')

// Światło: jasne zdjęcie leży na przygaszonej kopii i odsłania się maską od źródła światła
$$('.lampa').forEach((l) => { const jasne = l.firstElementChild, ciemne = jasne.cloneNode(true); jasne.classList.add('jasne'); ciemne.classList.add('ciemne'); (ciemne.matches('img') ? ciemne : $('img', ciemne)).alt = ''; l.prepend(ciemne) })
document.documentElement.classList.add('gasnie')
const pokoje = $$('[data-swiatlo]')
const zapal = (p, on) => { p.classList.toggle('swieci', on); const b = $('[role=switch]', p); b.setAttribute('aria-checked', on); $('span', b).textContent = on ? 'Zgaś światło' : 'Włącz światło' }
pokoje.forEach((p) => {
  $('[data-wlacznik]', p).innerHTML = '<button type="button" role="switch" class="wlacznik" aria-checked="false" aria-label="Światło"><i aria-hidden="true"></i><span aria-hidden="true"></span></button>'
  const b = $('[role=switch]', p)
  b.addEventListener('click', () => { p.dataset.reczne = 1; zapal(p, b.getAttribute('aria-checked') !== 'true') })
  zapal(p, bezRuchu.matches)
})
if (!bezRuchu.matches) {
  const start = $('[data-swiatlo=start]')
  setTimeout(() => { if (!start.dataset.reczne) zapal(start, true) }, 900)
  const o = new IntersectionObserver((w) => w.forEach((e) => { if (!e.isIntersecting) return; o.unobserve(e.target); const p = e.target.closest('[data-swiatlo]'); if (!p.dataset.reczne) zapal(p, true) }), { threshold: 0.5 })
  pokoje.filter((p) => p !== start).forEach((p) => o.observe($('.lampa', p)))
}
menu(); powieksz(); typografia()
