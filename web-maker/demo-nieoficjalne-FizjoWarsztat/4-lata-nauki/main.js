import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi, techniki, obszary, szkolenia } from '../../src/firmy/tryba.js'

const $ = (s) => document.querySelector(s)
const zdanie = (t) => bezSierot(t[0].toUpperCase() + t.slice(1).toLowerCase()) + '.'
$('[data-zakres]').innerHTML = zdanie(obszary.flatMap((o) => o.lista).join(', '))
$('[data-techniki]').innerHTML = zdanie(techniki.join(', '))
$('[data-ceny]').innerHTML = uslugi.map(([n, zl]) => `<div><dt>${n}</dt><dd>${zl}&nbsp;zł</dd></div>`).join('')

// Oś ma prawdziwą skalę: od początku 2015 do końca 2023, zakreślenie stoi tam, gdzie było szkolenie
const OD = 2015, LAT = 9
const proc = (r) => ((r - OD) / LAT) * 100
$('[data-lata]').innerHTML = Array.from({ length: LAT }, (_, i) => `<span>${OD + i}</span>`).join('')
$('[data-os]').innerHTML = szkolenia.map((s) => {
  const szer = s.do ? proc(s.do) - proc(s.od) : 100 / LAT / 12
  const lewo = s.od > 2018.9 && !s.do
  return `<li class="${lewo ? 'lewo' : ''}${szer > 15 ? ' dlugie' : ''}" style="--x: ${proc(s.od).toFixed(2)}%; --w: ${szer.toFixed(2)}%"><i aria-hidden="true"></i><div><b>${s.data}</b><p>${bezSierot(s.temat)}${s.gdzie ? `<span>${s.gdzie}</span>` : ''}</p></div></li>`
}).join('')
wspolne(firma)
