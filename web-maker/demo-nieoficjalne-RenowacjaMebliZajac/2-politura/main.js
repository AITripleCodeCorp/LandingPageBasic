import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, JAK_ODDAC } from '../../src/firmy/zajac.js'

$('[data-jak]').innerHTML = JAK_ODDAC.map(([n, o]) => `<div><h3>${n}</h3><p>${o}</p></div>`).join('')

// Duże zdjęcie przy usługach zmienia się z grupą, która jest akurat na środku ekranu
const scena = $('[data-scena]'), grupy = $$('[data-grupa]')
grupy.forEach((g) => scena.append($('figure', g).cloneNode(true)))
$$('img', scena).forEach((i) => { i.alt = '' })
document.documentElement.classList.add('zmienne')
const pokaz = (n) => { [...scena.children].forEach((f, i) => f.classList.toggle('teraz', i === n)); grupy.forEach((g, i) => g.classList.toggle('teraz', i === n)) }
const o = new IntersectionObserver((w) => w.forEach((e) => { if (e.isIntersecting) pokaz(grupy.indexOf(e.target)) }), { rootMargin: '-48% 0px -48% 0px' })
grupy.forEach((g) => o.observe(g)); pokaz(0)

wspolne(firma, { pasek: false })
menu(); powieksz(); typografia()
