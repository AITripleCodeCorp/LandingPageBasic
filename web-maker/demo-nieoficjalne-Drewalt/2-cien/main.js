import { wspolne } from '../../src/firma.js'
import { $, menu, obraz, powieksz, typografia } from '../../src/strona.js'
import { firma, KONSTRUKCJE } from '../../src/firmy/drewalt.js'

$('[data-co]').innerHTML = KONSTRUKCJE.map((k, i) => `<li><h3>${k.nazwa}</h3><p>${k.opis}</p>${i < 5 ? `<img src="${obraz(`drewalt/${k.img}.webp`)}" alt="${k.alt}" width="${k.w}" height="${k.h}" loading="lazy">` : '<i></i>'}<a href="${firma.cta.href}" aria-label="Zapytaj o: ${k.nazwa}">Zapytaj</a></li>`).join('')

wspolne(firma, { pasek: false })
menu(); powieksz(); typografia()
