import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, PRACE, FOTO, OPINIE, img, duze } from '../../src/mk/dane.js'

$('.prace').innerHTML = PRACE.map(([n, o, z]) => `<article>${img(z)}<h3>${n}</h3><p>${o}</p></article>`).join('')
$('.mur').innerHTML = FOTO.slice(1).map(([n, p]) => `<figure>${duze(n, p)}<figcaption>${p}</figcaption></figure>`).join('')
$('.cytaty').innerHTML = OPINIE.map(([c, a]) => `<blockquote><p>„${c}”</p><footer>${a}, opinia z Google</footer></blockquote>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
