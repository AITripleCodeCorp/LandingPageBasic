import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, pozostale } from '../../src/firmy/gancarek.js'
import { czesci, KOLEJNOSC } from '../../src/firmy/gancarek-skrzypce.js'

const $ = (s) => document.querySelector(s)
const OPIS = {
  spod: ['Spód z jaworu', 'Buduję skrzypce i altówki. Spód robię z jaworu, ręcznie.'],
  dusza: ['Dusza', 'Mały kołek ze środka skrzypiec, a dużo zmienia w brzmieniu. Reguluję jego ustawienie.'],
  wierzch: ['Wierzch ze świerku', 'Kleję pęknięcia, czyszczę, odświeżam i uzupełniam ubytki lakieru.'],
  szyjka: ['Szyjka i ślimak', 'Trzymam się klasycznych modeli, zwłaszcza Stradivariego i Guarneriego del Gesù.'],
  podbrodek: ['Podbródek', 'Dopasowuję go do instrumentu.'],
  strunnik: ['Strunnik', 'Struny, futerały i akcesoria kupisz u mnie na miejscu.'],
  podstawek: ['Podstawek', 'Dopasowuję go do instrumentu i ustawiam wysokość oraz rozstaw strun.'],
  kolki: ['Kołki', 'Dopasowuję kołki, żeby strojenie szło lekko.'],
  smyczek: ['Smyczek', 'Wymieniam włosie i śrubki, naprawiam pręt i żabkę.'],
}
const START = ['Kliknij część', 'Opowiem, co z nią robię w pracowni. Potem możesz złożyć skrzypce z powrotem.']
const POLE = { spod: '-104 0 208 360', dusza: '-26 -46 52 92', wierzch: '-104 0 208 360', szyjka: '-30 -240 60 380', podbrodek: '-108 286 100 78', strunnik: '-26 214 52 150', podstawek: '-28 166 56 46', kolki: '-54 -190 108 56', smyczek: '-22 -386 48 730' }
const c = czesci()
const svg = $('[data-skrzypce]')
svg.innerHTML = KOLEJNOSC.map((k) => {
  if (k === 'struny') return `<g class="cz struny">${c.struny}</g>`
  const [x, y, w, h] = POLE[k].split(' ')
  return `<g class="cz ${k}" role="button" tabindex="0" aria-pressed="false" aria-label="${OPIS[k][0]}" data-cz="${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>${c[k]}</g>`
}).join('')
const maly = matchMedia('(max-width: 800px)')
const okno = () => svg.setAttribute('viewBox', maly.matches ? '0 0 560 730' : '0 0 1300 660')
okno(); maly.addEventListener('change', okno)

const pokaz = ([t, o]) => { $('[data-opis]').innerHTML = `<h2>${bezSierot(t)}</h2><p>${bezSierot(o)}</p>` }
pokaz(START)
const wybierz = (el) => { document.querySelectorAll('[data-cz]').forEach((g) => g.setAttribute('aria-pressed', g === el)); pokaz(el ? OPIS[el.dataset.cz] : START) }
svg.addEventListener('click', (e) => { const g = e.target.closest('[data-cz]'); if (g) wybierz(g) })
svg.addEventListener('keydown', (e) => { const g = e.target.closest('[data-cz]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); wybierz(g) } })
$('[data-zloz]').addEventListener('click', (e) => {
  const zlozone = svg.classList.toggle('zlozone')
  e.currentTarget.textContent = zlozone ? 'Rozłóż na części' : 'Złóż skrzypce'; e.currentTarget.setAttribute('aria-pressed', zlozone)
  wybierz(null); if (zlozone) pokaz(['Gotowe do grania', 'Cały instrument buduję około trzech miesięcy.'])
})
$('[data-pozostale]').innerHTML = pozostale.map(([a, b]) => `<div><dt>${a}</dt><dd>${bezSierot(b)}.</dd></div>`).join('')
wspolne(firma)
