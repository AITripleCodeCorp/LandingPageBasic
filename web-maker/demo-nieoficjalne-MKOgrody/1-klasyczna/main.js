import { wspolne } from '../../src/firma.js'
import { $, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, PRACE, FOTO, OPINIE, img, duze } from '../../src/mk/dane.js'

const podpis = Object.fromEntries(FOTO)
$('.uslugi').innerHTML = PRACE.map(([n, o, f]) => `<li>${img(f)}<h3>${n}</h3><p>${o}</p></li>`).join('')
$('.siatka').innerHTML = ['rabata', 'niwaki', 'kora', 'sadzenie', 'zywoplot', 'taczka', 'koparka'].map((n) => `<figure>${duze(n, podpis[n])}<figcaption>${podpis[n]}</figcaption></figure>`).join('')
$('.cytaty').innerHTML = OPINIE.map(([t, kto]) => `<blockquote><p>„${t}”</p><footer>${kto}, opinia w Google</footer></blockquote>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
// Nagłówek jest przezroczysty tylko na zdjęciu
new IntersectionObserver(([e]) => $('.gora').classList.toggle('pelna', !e.isIntersecting), { rootMargin: '-90px 0px 0px' }).observe($('.start'))
