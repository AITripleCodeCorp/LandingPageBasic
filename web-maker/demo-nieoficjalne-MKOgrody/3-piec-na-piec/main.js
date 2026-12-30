import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, PRACE, FOTO, OPINIE, img, duze } from '../../src/mk/dane.js'

$('#opinie').innerHTML = OPINIE.map(([c, a, z, t]) => `<article>${img(z, FOTO.find((f) => f[0] === z)[1])}<blockquote><p>„${c}”</p><footer>${a}, opinia z Google</footer></blockquote></article>`).join('')
$('.pasek').innerHTML = FOTO.filter(([n]) => n !== 'niwaki').map(([n, p]) => `<figure>${duze(n, p)}<figcaption>${p}</figcaption></figure>`).join('')
$('#prace dl').innerHTML = PRACE.map(([n, o]) => `<div><dt>${n}</dt><dd>${o}</dd></div>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
