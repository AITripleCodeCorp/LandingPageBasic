import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, OGRODY, OFERTA, ETAPY, img, duze } from '../../src/greentar/dane.js'

$('.ogrody').innerHTML = OGRODY.map((o) => {
  const przed = o.foto[0], po = o.foto.filter((f) => f[2] === 2)
  return `<article><div class="glowne">${duze(po[1]?.[0] || po[0][0], `${o.nazwa}. ${(po[1] || po[0])[1]}`)}</div><div class="obok"><h3>${o.nazwa}</h3><p>${o.opis}</p><div class="male"><figure>${duze(przed[0], `${o.nazwa}. ${przed[1]}`)}<figcaption>Przed</figcaption></figure><figure>${duze(o.foto[2][0], `${o.nazwa}. ${o.foto[2][1]}`)}<figcaption>W trakcie</figcaption></figure><figure>${duze(po[0][0], `${o.nazwa}. ${po[0][1]}`)}<figcaption>Po</figcaption></figure></div></div></article>`
}).join('')
$('.karty').innerHTML = OFERTA.map(([n, o, z]) => `<article>${img(z)}<h3>${n}</h3><p>${o}</p></article>`).join('')
$('.jak ol').innerHTML = ETAPY.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
