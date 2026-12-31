import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia, wejscia } from '../../src/strona.js'
import { firma, PRACE, FOTO, img, duze } from '../../src/mk/dane.js'
import { trawa } from './trawa.js'

const podpis = Object.fromEntries(FOTO)
const KROKI = [['Równamy ziemię', ['koparka', 'taczka']], ['Sadzimy', ['sadzenie', 'kora']], ['Dbamy dalej', ['brzozy', 'zywoplot']]]
$('.uslugi ul').innerHTML = PRACE.map(([n, o, f]) => `<li>${img(f)}<div><h3>${n}</h3><p>${o}</p></div></li>`).join('')
$('.kroki').innerHTML = KROKI.map(([n, foto]) => `<div class="krok"><h3>${n}</h3>${foto.map((f) => `<figure>${duze(f, podpis[f])}<figcaption>${podpis[f]}</figcaption></figure>`).join('')}</div>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
wejscia('.krok figure', 0.15)
$$('.trawa').forEach(trawa)
