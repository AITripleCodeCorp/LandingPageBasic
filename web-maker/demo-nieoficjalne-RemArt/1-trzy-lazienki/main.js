import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, USLUGI, REALIZACJE, img, duze } from '../../src/remart/dane.js'

const STYLE = [
  { id: 'kamien', styl: 'Jasna i elegancka', kadr: 'wanna', cechy: ['Wanna wolnostojąca', 'Kamienna ściana', 'Podświetlone wnęki', 'Drewniane półki', 'Prysznic bez progu'], ile: ['calosc', 'wneki', 'umywalka', 'prysznic-front'] },
  { id: 'poddasze', styl: 'Spokojna, pod skosem', kadr: 'poddasze', cechy: ['Zabudowa skosu', 'Drewniane lamele', 'Światło po linii dachu', 'Okrągłe lustro', 'Duża szafka'], ile: [] },
  { id: 'bursztyn', styl: 'Odważna, z mocną ścianą', kadr: 'bursztyn', cechy: ['Jedna ozdobna ściana', 'Złota armatura', 'Pionowe linie światła', 'Czarny grzejnik', 'Prysznic w narożniku'], ile: ['bursztyn-2', 'bursztyn-prysznic', 'bursztyn-4', 'bursztyn-3'] },
]
const real = (id) => REALIZACJE.find((r) => r.id === id)
$('.drzwi').innerHTML = STYLE.map((s) => `<button type="button" data-id="${s.id}">${img(s.kadr, '', 'fetchpriority="high"')}<span>${s.styl}</span></button>`).join('')
$('.uslugi ul').innerHTML = USLUGI.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')
$('.inne').innerHTML = real('inne').foto.map(([n, p]) => `<figure>${duze(n, p)}<figcaption>${p}</figcaption></figure>`).join('')
$('.szczegoly').innerHTML = STYLE.map((s) => {
  const r = real(s.id), podpis = (n) => r.foto.find((f) => f[0] === n)[1]
  return `<div data-s="${s.id}" class="${s.ile.length ? '' : 'jedno'}"><div class="s-opis"><h2>${r.nazwa}</h2><p>${r.opis}</p><ul>${s.cechy.map((c) => `<li>${c}</li>`).join('')}</ul></div><div class="s-foto">${(s.ile.length ? s.ile : [s.kadr]).map((n) => duze(n, podpis(n))).join('')}</div></div>`
}).join('')
const wybierz = (id) => {
  document.body.dataset.styl = id
  $$('.drzwi button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === id))
  $$('.szczegoly > div').forEach((d) => { d.hidden = d.dataset.s !== id })
}
$('.drzwi').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) wybierz(b.dataset.id) })
wybierz('kamien')

wspolne(firma); menu(); powieksz(); typografia()
