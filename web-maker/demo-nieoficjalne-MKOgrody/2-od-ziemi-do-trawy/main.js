import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, PRACE, FOTO, duze } from '../../src/mk/dane.js'

$('.prace').innerHTML = PRACE.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')
$('.gotowe').innerHTML = FOTO.filter(([n]) => ['brzozy', 'rabata', 'podjazd', 'zywoplot'].includes(n)).map(([n, p]) => `<figure>${duze(n, p)}<figcaption>${p}</figcaption></figure>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
