import { wspolne } from '../../src/firma.js'
import { $, menu, obraz, powieksz, typografia, wejscia } from '../../src/strona.js'
import { firma, KROKI, RZECZY } from '../../src/firmy/meblarnia.js'

$('[data-real]').innerHTML = ['stol', 'hokery', 'nogi', 'stelaz', 'zlote-wieczor'].map((k) => {
  const [nazwa, alt, w, h] = RZECZY[k]
  return `<figure class="${k}"><button type="button" data-duze="${nazwa}"><img src="${obraz(`meblarnia/${k}.webp`)}" alt="${alt}" width="${w}" height="${h}" loading="lazy"></button><figcaption>${nazwa}</figcaption></figure>`
}).join('')
$('[data-kroki]').innerHTML = KROKI.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')

wspolne(firma, { pasek: false })
menu(); powieksz(); wejscia('.linia', 0.05); typografia()
