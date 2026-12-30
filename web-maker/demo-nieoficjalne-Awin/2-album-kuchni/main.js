import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, KUCHNIE, KROKI, src, duze } from '../../src/awin/dane.js'

// Każda kuchnia ma tło wzięte ze zdjęć: [id, tło, tekst, krótka nazwa]
const ALBUM = [[71, '#a50f1d', '#fff', 'Czerwona'], [84, '#a4c93a', '#171a10', 'Czarna i zielona'], [92, '#8f3f22', '#fff', 'Cegła'], [100, '#3b2a24', '#f8efe8', 'Orzech'], [97, '#ffd591', '#2f2108', 'Słońce'], [73, '#15181c', '#f1f4f6', 'Czarna'], [95, '#c65a2a', '#1c0d05', 'Pas drewna'], [81, '#4a1c10', '#fde9cf', 'Klasyczna'], [91, '#5d6f75', '#fff', 'Szara']]
const k = (id) => KUCHNIE.find((x) => x.id === id)
$('.grzbiety').innerHTML = ALBUM.map(([id, t, c, n]) => `<a href="#k${id}" style="--t:${t};--c:${c};background-image:url(${src(k(id).foto[0][0])})"><span>${n}</span></a>`).join('')
$('#album').innerHTML = ALBUM.map(([id, t, c], i) => { const x = k(id); return `<section class="rozkladowka u${i % 3}" id="k${id}" style="--t:${t};--c:${c}"><header><h2>${x.nazwa}</h2><p>${x.opis}</p></header>${x.foto.slice(0, 4).map(([n, p], j) => `<figure class="f${j}">${duze(n, `${x.nazwa}. ${p}`)}<figcaption>${p}</figcaption></figure>`).join('')}</section>` }).join('')
$('.zakres ol').innerHTML = KROKI.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
