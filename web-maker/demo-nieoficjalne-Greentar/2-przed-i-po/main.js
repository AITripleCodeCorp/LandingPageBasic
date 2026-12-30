import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, OGRODY, OFERTA, etapy, img } from '../../src/greentar/dane.js'

const ETAP = ['Przed', 'W trakcie', 'Gotowe']
const suwak = $('.suwak input')
// Na start ogród, w którym najlepiej widać zmianę, w połowie pracy
const LISTA = [4, 3, 2, 1, 5].map((id) => OGRODY.find((x) => x.id === id))
let o = LISTA[0]
$('.ktory').innerHTML = LISTA.map((x, i) => `<button type="button" data-i="${i}">${x.nazwa}</button>`).join('')
const pokaz = (n) => {
  const [, podpis, etap] = o.foto[n]
  suwak.value = n; suwak.setAttribute('aria-valuetext', `${ETAP[etap]}: ${podpis}`)
  suwak.style.setProperty('--p', `${n / (o.foto.length - 1) * 100}%`)
  // Każde kolejne zdjęcie kładzie się na poprzednim, więc widać, jak ogród się zmienia
  $$('.klatki img').forEach((z, i) => z.classList.toggle('jest', i <= n))
  $$('.tasma button').forEach((b, i) => b.setAttribute('aria-pressed', i === n))
  $('.etap b').textContent = ETAP[etap]; $('.etap').dataset.e = etap; $('.etap span').textContent = podpis; typografia($('.etap'))
}
const ogrod = (i) => {
  o = LISTA[i]
  $$('.ktory button').forEach((b, j) => b.setAttribute('aria-pressed', i === j))
  $('.klatki').innerHTML = o.foto.map(([n, p]) => img(n, p, '')).join('')
  $('.tasma').innerHTML = o.foto.map(([n, p], j) => `<button type="button" data-n="${j}" aria-label="${p}">${img(n, '', '')}</button>`).join('')
  $('.opis').textContent = o.opis; typografia($('.opis'))
  suwak.max = o.foto.length - 1; pokaz(0)
}
suwak.addEventListener('input', () => pokaz(+suwak.value))
$('.tasma').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pokaz(+b.dataset.n) })
$('.ktory').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) ogrod(+b.dataset.i) })
ogrod(0); pokaz(4)
$('.karty').innerHTML = OFERTA.map(([n, t, z]) => `<article>${img(z)}<div><h3>${n}</h3><p>${t}</p></div></article>`).join('')
$('.etapy ol').innerHTML = etapy.map(([n, t]) => `<li><h3>${n}</h3><p>${t}</p></li>`).join('')

wspolne(firma); menu(); typografia()
