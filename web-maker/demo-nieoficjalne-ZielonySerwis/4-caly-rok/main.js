import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/zielony.js'
import { drzewo, gole, swierk, krzew, kwiaty, trawy, kula, zraszacz } from '../../src/firmy/zielony-rosliny.js'

const $ = (s) => document.querySelector(s)
const PORY = [
  ['Wiosna', '#c7ebbb', '#163b25', 'Zakładamy ogrody i&nbsp;trawniki. Sadzimy, nawozimy, robimy zbiorniki wodne.'],
  ['Lato', '#7fd0f2', '#0c3145', 'Kosimy trawniki, robimy nawadnianie i&nbsp;chronimy rośliny przed szkodnikami.'],
  ['Jesień', '#f8b95d', '#45200a', 'Tniemy drzewa i&nbsp;krzewy. Drewno zabieramy albo przygotowujemy na opał.'],
  ['Zima', '#33477c', '#ffffff', 'Odśnieżamy drogi, place i&nbsp;dachy.'],
]
$('[data-slowa]').innerHTML = PORY.map(([n, , , t]) => `<article><h2>${n}</h2><p>${t}</p></article>`).join('')
$('[data-pory]').innerHTML = PORY.map(([n], i) => `<button type="button" data-pora="${i}">${n}</button>`).join('')
$('[data-uslugi]').innerHTML = ['projekt', 'formowanie', 'zakladanie'].map((k) => `<div><dt>${bezSierot(uslugi[k][0])}</dt><dd>${bezSierot(uslugi[k][1])}</dd></div>`).join('')
wspolne(firma)

// Planeta: pory roku co 90 stopni, rośliny stoją na jej obwodzie
const WIOSNA = ['#e78fa9', '#f3aebf', '#fbd0d8'], MLODE = ['#69b158', '#86c86a', '#a8dc83'], LATO = ['#1f6f42', '#2f8a50', '#53a861'], JESIEN = ['#b8431f', '#d9652a', '#f08c3a'], ZLOTE = ['#c98316', '#e5a422', '#f6c445']
const klody = [[-46, 0], [0, 0], [46, 0], [-23, -40], [23, -40], [0, -80]].map(([x, y]) => `<circle cx="${x}" cy="${y - 23}" r="23" fill="#8a5a36"/><circle cx="${x}" cy="${y - 23}" r="17" fill="#e6bd86"/><circle cx="${x}" cy="${y - 23}" r="8" fill="none" stroke="#b98a55" stroke-width="3"/>`).join('')
const kosiarka = '<path d="M-52-14h104q8-44-22-48h-52q-34 4-30 48z" fill="#e2462c"/><path d="M-24-62h44v-18h-44z" fill="#22303a"/><circle cx="-38" cy="-13" r="15" fill="#22303a"/><circle cx="38" cy="-13" r="15" fill="#22303a"/><path d="M46-34L112-128h22" fill="none" stroke="#22303a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'
const taczka = '<path d="M-66-74H60L34-24h-72z" fill="#2f7fb8"/><circle cx="44" cy="-14" r="16" fill="#22303a"/><path d="M-34-26l-10 26M-60-66l-66-14" stroke="#22303a" stroke-width="8" stroke-linecap="round"/><path d="M-60-76q50-46 112 0z" fill="#6b4630"/>'
const lopata = '<path d="M0-20L64-190M50-196l30 11" stroke="#a8703f" stroke-width="10" stroke-linecap="round"/><path d="M-34 6L8-60l42 16L24 26z" fill="#e2462c"/>'
const zaspa = (w) => `<path d="M${-w} 4Q${-w * .6} ${-w * .5} ${-w * .1} ${-w * .42}T${w} 4z" fill="#fff"/>`
const grabie = '<path d="M0-8L-44-210" stroke="#a8703f" stroke-width="9" stroke-linecap="round"/><path d="M-30-4H34M-28-4v18M-14-4v18M2-4v18M16-4v18M32-4v18" stroke="#22303a" stroke-width="6" stroke-linecap="round"/>'
const liscie = (k, z) => Array.from({ length: 16 }, (_, i) => `<ellipse cx="${((i * 37 + z) % 130) - 65}" cy="${-4 - ((i * 13) % 34) * (1 - Math.abs(((i * 37 + z) % 130) - 65) / 80)}" rx="13" ry="7" transform="rotate(${(i * 47) % 60 - 30} 0 0)" fill="${k[i % k.length]}"/>`).join('')
const staw = '<ellipse cy="6" rx="120" ry="17" fill="#d9ccb2"/><ellipse cy="4" rx="104" ry="11" fill="#3f9dbf"/>'
const RZECZY = [
  // [kąt od środka pory, skala, rysunek]
  [[-39, 1.05, drzewo(MLODE, { z: 3 })], [-29, .9, kwiaty(['#f3593f', '#ffc83d'], 9, 1)], [-21, 1.2, drzewo(WIOSNA, { kwiaty: '#fff4f4', z: 2 })], [-11, 1, taczka], [-3.5, .95, kwiaty(['#ffc83d', '#fff', '#e8527a'], 9, 6)], [4.5, 1, staw], [11.5, 1.1, trawy('#4a9560', 11, 90)], [18, 1.02, drzewo(WIOSNA, { kwiaty: '#fff4f4', z: 9 })], [27, 1, krzew(MLODE, 3)], [36, 1.25, drzewo(MLODE, { z: 12 })]],
  [[-38, 1.1, drzewo(LATO, { z: 1 })], [-28, 1.1, kula(48)], [-20, 1.3, drzewo(LATO, { z: 6 })], [-10, 1, kosiarka], [1, 1, zraszacz('#ffffff')], [12, .95, kwiaty(['#7a5bc7', '#fff', '#ffc83d'], 9, 3)], [19, 1.15, drzewo(LATO, { kwiaty: '#e2462c', z: 8 })], [28, 1.2, kula(56)], [37, 1, drzewo(['#3a8a4c', '#55a35a', '#7fc06d'], { z: 15 })]],
  [[-38, 1.1, drzewo(ZLOTE, { z: 2 })], [-28, 1, krzew(JESIEN, 1)], [-20, 1.25, drzewo(JESIEN, { z: 4 })], [-10, 1, liscie(['#d9652a', '#f6c445', '#b8431f'], 7)], [-6.5, 1, grabie], [3.5, 1.05, klody], [13, .95, drzewo(ZLOTE, { z: 11 })], [22, 1.05, liscie(['#f08c3a', '#c98316', '#d9652a'], 30)], [30, 1.25, drzewo(JESIEN, { z: 13 })], [39, 1, krzew(ZLOTE, 6)]],
  [[-38, 1.05, gole('#5a3f3a')], [-29, .9, swierk('#25605a', '#327269', '#fff')], [-20, 1.2, swierk('#25605a', '#327269', '#fff')], [-10, 1, zaspa(92)], [-1, 1, lopata], [6, 1, zaspa(66)], [14, 1.1, gole('#4c3a4a')], [23, 1.3, swierk('#25605a', '#327269', '#fff')], [31, .85, swierk('#25605a', '#327269', '#fff')], [38, 1, zaspa(80)]],
]
$('[data-planeta]').innerHTML = RZECZY.map((r, p) => r.map(([a, s, t]) => `<g transform="rotate(${p * 90 + a}) translate(0 -996) scale(${s})">${t}</g>`).join('')).join('')
$('[data-snieg]').innerHTML = Array.from({ length: 46 }, (_, i) => `<i style="left:${(i * 61.8) % 100}%;--w:${4 + (i * 7) % 6}px;animation-duration:${7 + (i * 5) % 8}s;animation-delay:${-((i * 3.7) % 15)}s"></i>`).join('')

const rok = $('[data-rok]'), kadr = $('.kadr'), planeta = $('.planeta'), artykuly = [...document.querySelectorAll('[data-slowa] article')], guziki = [...document.querySelectorAll('[data-pora]')]
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => { const [x, y] = [hex(a), hex(b)]; return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(' ')})` }
let teraz = 0, petla = 0
// Każda pora zatrzymuje się na chwilę, zanim planeta obróci się dalej
const zeScrolla = () => { const s = Math.min(3, Math.max(0, (-rok.getBoundingClientRect().top / (rok.offsetHeight - innerHeight)) * 3.5 - .15)), i = Math.floor(s), t = Math.min(1, Math.max(0, (s - i - .22) / .56)); return i + t * t * (3 - 2 * t) }
function klatka() {
  petla = 0
  const cel = zeScrolla(); teraz += (cel - teraz) * (matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : .14); if (Math.abs(cel - teraz) < .0006) teraz = cel
  const i = Math.min(2, Math.floor(teraz)), t = teraz - i
  planeta.style.transform = `rotate(${-teraz * 90}deg)`; kadr.style.backgroundColor = mix(PORY[i][1], PORY[i + 1][1], t); kadr.style.color = mix(PORY[i][2], PORY[i + 1][2], Math.min(1, Math.max(0, (t - .4) * 5)))
  artykuly.forEach((a, k) => { const d = Math.abs(teraz - k), o = Math.max(0, 1 - d * 2.6); a.style.opacity = o; a.style.visibility = o ? 'visible' : 'hidden'; a.style.transform = `translateX(${(k - teraz) * 60}px)` })
  guziki.forEach((b, k) => b.setAttribute('aria-pressed', k === Math.round(teraz))); $('[data-snieg]').style.opacity = Math.max(0, teraz * 2.5 - 6.5)
  if (teraz !== cel) petla = requestAnimationFrame(klatka)
}
const popros = () => { if (!petla) petla = requestAnimationFrame(klatka) }
$('[data-pory]').addEventListener('click', (e) => { const b = e.target.closest('[data-pora]'); if (b) scrollTo({ top: rok.offsetTop + ((+b.dataset.pora + .17) / 3.5) * (rok.offsetHeight - innerHeight) }) })
addEventListener('scroll', popros, { passive: true }); addEventListener('resize', popros); klatka()
