import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, powieksz, typografia, wejscia } from '../../src/strona.js'
import { firma, JAK_ODDAC } from '../../src/firmy/zajac.js'

$('[data-jak]').innerHTML = JAK_ODDAC.map(([n, o]) => `<div><dt>${n}</dt><dd>${o}</dd></div>`).join('')
// Obrazy w jednej grupie rozjaśniają się po kolei
$$('ul, .dwie').forEach((g) => $$('.obraz', g).forEach((o, i) => o.style.setProperty('--i', i)))

const sciana = $('[data-sciana]'), kroki = $$('[data-krok]')
const przesun = (d) => sciana.scrollBy({ left: d * Math.min(560, sciana.clientWidth * 0.8), behavior: bezRuchu.matches ? 'auto' : 'smooth' })
const granice = () => { kroki[0].disabled = sciana.scrollLeft < 8; kroki[1].disabled = sciana.scrollLeft > sciana.scrollWidth - sciana.clientWidth - 8 }
kroki.forEach((k) => k.addEventListener('click', () => przesun(+k.dataset.krok)))
sciana.addEventListener('scroll', granice, { passive: true }); new ResizeObserver(granice).observe(sciana); granice()

$$('.zamiana').forEach((z) => z.addEventListener('click', () => z.setAttribute('aria-pressed', z.getAttribute('aria-pressed') !== 'true')))

wspolne(firma, { pasek: false })
menu(); powieksz(); typografia(); wejscia('.obraz', 0.15)
