import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, pakiety, OFERTA, img, duze } from '../../src/greentar/dane.js'

// Miesiące od 1 do 12 (początek, koniec), tło, tekst i zdjęcia pakietu
const SEZON = {
  wiosna: { m: [[3, 5]], t: '#b7dc6d', c: '#1b2d0a', f: [['opieka-4', 'Trawnik w połowie wertykulacji'], ['opieka-7', 'Porządki na trawniku']] },
  trawnik: { m: [[4, 10]], t: '#1f7a35', c: '#fff', f: [['opieka-3', 'Trawnik po pielęgnacji'], ['opieka-2', 'Ten sam teren z kretowiskami'], ['opieka-1', 'I na samym początku']] },
  lato: { m: [[6, 8]], t: '#f7d154', c: '#2c2205', f: [['opieka-8', 'Przycinanie wysokiego żywopłotu'], ['opieka-6', 'Oprysk drzew']] },
  jesien: { m: [[9, 11]], t: '#d9641e', c: '#1f0b00', f: [['opieka-9', 'Porządki przy oczku wodnym'], ['opieka-11', 'Sprzęt przyjeżdża z nami']] },
  zima: { m: [[1, 2], [11, 12]], t: '#cfe3f2', c: '#102a3f', f: [['ogrod3-8', 'Iglaki, które zostają zielone zimą'], ['ogrod4-9', 'Młode tuje w białym kamieniu']] },
}
$('.miesiace').innerHTML = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'].map((m) => `<span>${m}</span>`).join('')
$('.paski').innerHTML = pakiety.map((p) => { const s = SEZON[p.id], k = s.m.at(-1); return `<a href="#${p.id}" style="--t:${s.t};--c:${s.c}">${s.m.map(([a, b]) => `<i style="grid-column:${a}/${b + 1}"></i>`).join('')}<span style="grid-column:${k[0] > 8 ? `1/${k[0]}` : `${k[0]}/-1`}"${k[0] > 8 ? ' class="lewo"' : ''}>${p.nazwa}</span></a>` }).join('')
$('#pakiety').innerHTML = pakiety.map((p) => { const s = SEZON[p.id]; return `<section class="pakiet" id="${p.id}" style="--t:${s.t};--c:${s.c}"><div><p class="kiedy">${p.kiedy}</p><h2>${p.nazwa}</h2><ul>${p.lista.map((l) => `<li>${l}</li>`).join('')}</ul></div><div class="foto n${s.f.length}">${s.f.map(([n, o]) => `<figure>${duze(n, o)}<figcaption>${o}</figcaption></figure>`).join('')}</div></section>` }).join('')
$('.karty').innerHTML = OFERTA.slice(0, 5).map(([n, o, z]) => `<article>${img(z)}<h3>${n}</h3><p>${o}</p></article>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
