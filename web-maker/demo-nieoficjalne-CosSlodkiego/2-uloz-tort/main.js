import { wspolne, kopiuj } from '../../src/firma.js'
import { firma } from '../../src/firmy/cos.js'
import { tort } from '../../src/firmy/cos-tort.js'

const $ = (s) => document.querySelector(s)
const KOLORY = { biały: '#fffaf0', różowy: '#ff5b98', żółty: '#ffd84d', miętowy: '#9fe3cb', błękitny: '#8cc4ff', czerwony: '#ee3b2f', czekoladowy: '#6a3625' }
const OZDOBY = { kwiaty: 'kwiaty', owoce: 'owoce', polewa: 'polewa', falbany: 'falbany', brak: 'bez ozdób' }
const PIETRA = ['jedno piętro', 'dwa piętra', 'trzy piętra', 'cztery piętra', 'pięć pięter']
const stan = { kolory: ['czerwony', 'biały', 'żółty'], wybrane: 0, ozdoba: 'kwiaty' }
const nazwa = (i) => (stan.kolory.length === 1 ? 'Całość' : i === 0 ? 'Dół' : i === stan.kolory.length - 1 ? 'Góra' : `${i + 1}.`)

$('[data-kolory]').innerHTML = Object.entries(KOLORY).map(([k, v]) => `<button type="button" data-kolor="${k}" aria-label="${k}" style="--k: ${v}"></button>`).join('')
$('[data-ozdoba]').innerHTML = Object.entries(OZDOBY).map(([k, v]) => `<button type="button" data-ozd="${k}">${v}</button>`).join('')

function rysuj() {
  const { kolory, wybrane, ozdoba } = stan
  const h0 = Math.min(150, 520 / kolory.length)
  $('[data-tort]').innerHTML = tort({ kolory: kolory.map((k) => KOLORY[k]), ozdoba, h0, w0: 420, patera: '#fff', roze: ['#ff86b5', '#f55b98', '#a3134f'] })
  $('[data-ile]').textContent = kolory.length
  $('[data-mniej]').disabled = kolory.length === 1; $('[data-wiecej]').disabled = kolory.length === 5
  $('[data-ktore]').innerHTML = kolory.map((_, i) => `<button type="button" data-nr="${i}" aria-pressed="${i === wybrane}">${nazwa(i)}</button>`).join('')
  document.querySelectorAll('[data-kolor]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.kolor === kolory[wybrane]))
  document.querySelectorAll('[data-ozd]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ozd === ozdoba))
  const ile = PIETRA[kolory.length - 1], opis = kolory.length === 1 ? `kolor ${kolory[0]}` : `od dołu ${kolory.join(', ')}`
  $('[data-tekst]').textContent = `Dzień dobry! Podoba nam się taki tort: ${ile}, ${opis}, ${ozdoba === 'brak' ? 'bez ozdób' : `ozdoby: ${OZDOBY[ozdoba]}`}. Czy możemy porozmawiać o projekcie i terminie?`
}
$('.kuchnia').addEventListener('click', (e) => {
  const b = e.target.closest('button, [data-pietro]'); if (!b) return
  const d = b.dataset, fokus = d.nr
  if (d.pietro !== undefined) stan.wybrane = +d.pietro
  if (d.nr !== undefined) stan.wybrane = +d.nr
  if (d.kolor) stan.kolory[stan.wybrane] = d.kolor
  if (d.ozd) stan.ozdoba = d.ozd
  if ('wiecej' in d) stan.kolory.push(Object.keys(KOLORY)[(Object.keys(KOLORY).indexOf(stan.kolory.at(-1)) + 1) % 7])
  if ('mniej' in d) { stan.kolory.pop(); stan.wybrane = Math.min(stan.wybrane, stan.kolory.length - 1) }
  rysuj()
  if (fokus !== undefined) $(`[data-nr="${fokus}"]`).focus()
})
$('[data-kopiuj]').addEventListener('click', (e) => kopiuj(e.currentTarget, $('[data-tekst]').textContent))
rysuj(); wspolne(firma)
