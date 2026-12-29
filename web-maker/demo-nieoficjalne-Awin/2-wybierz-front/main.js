import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/awin.js'
import { kuchnia, front, FRONTY, BLATY } from '../../src/firmy/awin-kuchnia.js'

const $ = (s) => document.querySelector(s), stan = { rodzaj: 'ramkowe', blat: 'laminat' }
const SCIANY = { drewniane: '#cfdfd2', foliowane: '#e8b79c', lakierowane: '#e7e4df', patynowane: '#a9bd9c', aluminiowe: '#efe3d0', fornirowane: '#d5dde8', ramkowe: '#f3d9b8' }
$('[data-fronty]').innerHTML = Object.entries(FRONTY).map(([k, f], i) => `<button type="button" data-rodzaj="${k}"><svg viewBox="0 0 120 150" aria-hidden="true">${front(k, 0, 0, 120, 150, 100 + i)}</svg>${f.nazwa}</button>`).join('')
$('[data-blaty]').innerHTML = `<span>Blat</span>${Object.entries(BLATY).map(([k, [n, c]]) => `<button type="button" data-blat="${k}"><i style="background: ${c}"></i>${n}</button>`).join('')}`
$('[data-uslugi]').innerHTML = Object.values(uslugi).map(([a, b]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

function pokaz() {
  const f = FRONTY[stan.rodzaj], sciana = SCIANY[stan.rodzaj]
  $('[data-kuchnia]').innerHTML = kuchnia({ ...stan, sciana }); document.body.style.setProperty('--sciana', sciana)
  document.querySelectorAll('[data-rodzaj], [data-blat]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.rodzaj === stan.rodzaj || b.dataset.blat === stan.blat))
  $('[data-nazwa]').textContent = `${f.nazwa.startsWith('MDF') ? f.nazwa.replace('MDF', 'Fronty MDF') : `Fronty ${f.nazwa.toLowerCase()}`}, blat ${BLATY[stan.blat][0].toLowerCase()}`; $('[data-opis]').textContent = `${f.opis} Zadzwoń, a doradzimy, co sprawdzi się u Ciebie.`
}
$('.wybor').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; Object.assign(stan, b.dataset); pokaz() })
pokaz()
