import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/filbud.js'
import * as P from '../../src/firmy/filbud-pokoj.js'

const $ = (s) => document.querySelector(s)
const OPCJE = {
  sufit: ['Sufit', [['Zwykły', () => P.sufit('#f4f4f2')], ['Podwieszany', () => P.sufit('#ececea') + P.podwieszany(false)], ['Ze światłem', () => P.sufit('#e4e3df') + P.podwieszany(true)]]],
  sciany: ['Ściany', [['Błękit', () => P.sciany('#8fb5bd')], ['Szałwia', () => P.sciany('#a9b998')], ['Glina', () => P.sciany('#d79a78')], ['Tapeta', () => P.sciany('#efe8da') + P.tapeta('#2f6f6a')], ['Lamele', () => P.sciany('#e8e2d6') + P.lamele()]]],
  podloga: ['Podłoga', [['Dąb', () => P.deski('#c99a63')], ['Orzech', () => P.deski('#7d5237')], ['Jasna', () => P.deski('#ddd0bb')], ['Płytki', () => P.plytkiPodl('#e9e6df', '#48636b')]]],
}
const stan = { sufit: 1, sciany: 0, podloga: 0 }, svg = $('[data-pokoj]')
svg.innerHTML = `${Object.keys(OPCJE).map((k) => `<g data-czesc="${k}"></g>`).join('')}<g class="meble">${P.okno()}<g opacity=".34">${P.slonce(.1)}</g>${P.meble()}</g>`
$('[data-wybor]').innerHTML = Object.entries(OPCJE).map(([k, [n, o]]) => `<div role="group" aria-label="${n}"><b>${n}</b>${o.map(([t], i) => `<button type="button" data-k="${k}" data-i="${i}">${t}</button>`).join('')}</div>`).join('')
$('[data-uslugi]').innerHTML = Object.values(uslugi).map(([a, b]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

function pokaz(k, animuj) {
  const g = $(`[data-czesc="${k}"]`); g.innerHTML = OPCJE[k][1][stan[k]][1]()
  if (animuj) g.animate([{ opacity: .1 }, { opacity: 1 }], 350)
  document.querySelectorAll(`button[data-k="${k}"]`).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.i === stan[k]))
}
Object.keys(OPCJE).forEach((k) => pokaz(k))
svg.addEventListener('click', (e) => { const k = e.target.closest('[data-czesc]')?.dataset.czesc; if (k) { stan[k] = (stan[k] + 1) % OPCJE[k][1].length; pokaz(k, true) } })
$('[data-wybor]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { stan[b.dataset.k] = +b.dataset.i; pokaz(b.dataset.k, true) } })
