import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi, OTWARTE } from '../../src/firmy/mk.js'

const $ = (s) => document.querySelector(s), DNI = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'], godz = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`
$('[data-dni]').innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => `<button type="button" data-d="${d}" aria-label="${DNI[d]}">${['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb'][d]}</button>`).join('')
$('[data-uslugi]').innerHTML = Object.values(uslugi).map(([a, b]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

const los = (i) => { const x = Math.sin(i * 77.1 + 3) * 43758.5; return x - Math.floor(x) }
const drzewo = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0V-120h18V0Z"/><path d="M0-330a92 92 0 0 1 90 78 78 78 0 0 1-16 152h-150a80 80 0 0 1-14-152 92 92 0 0 1 90-78Z"/></g>`
const swierk = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-10 0v-30h-70l50-80h-34l46-80h-30L0-300l48 110H18l46 80H30l50 80H10V0Z"/>`
$('[data-niebo]').innerHTML = `<defs><linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" data-n0/><stop offset="1" data-n1/></linearGradient></defs><rect width="1600" height="900" fill="url(#n)"/>
  <g data-gwiazdy fill="#fff">${Array.from({ length: 60 }, (_, i) => `<circle cx="${los(i) * 1600}" cy="${los(i + 70) * 480}" r="${1.3 + los(i + 30) * 2.2}"/>`).join('')}</g><circle r="150" data-poswiata/><circle r="78" data-slonce/>
  <g data-w="0">${swierk(90, 650, .8)}${swierk(170, 660, 1)}${drzewo(1490, 660, .8)}${swierk(1370, 650, .9)}${drzewo(330, 660, .55)}<path d="M0 640Q400 590 800 630T1600 610V900H0Z"/></g>
  <g data-w="1"><g data-dom><path d="M1020 690V540l130-96 130 96v150Z"/><path d="M996 556L1150 440l154 116-14 20-140-104-140 104Z"/></g>${drzewo(560, 720, .78)}<path d="M0 700Q500 640 1000 690T1600 670V900H0Z"/></g><g data-okna data-dom><rect x="1070" y="570" width="54" height="60"/><rect x="1176" y="570" width="54" height="60"/></g>
  <g data-w="2">${drzewo(1400, 800, 1.25)}${Array.from({ length: 9 }, (_, i) => `<circle cx="${60 + i * 62}" cy="${792 - (i % 2) * 12}" r="${46 + los(i) * 20}"/>`).join('')}<path d="M0 790Q600 740 1600 780V900H0Z"/></g>`

// Kolory nieba i ziemi o różnych porach: [minuta, niebo góra, niebo dół, tył, środek, przód]
const PORY = [[300, '#171d45', '#4b3a70', '#262a56', '#1c2048', '#121535'], [380, '#51589c', '#f79a78', '#4e4a78', '#38375f', '#242446'], [450, '#8fc7ea', '#ffe2b0', '#8dbb8d', '#5c9c66', '#2f6d45'], [720, '#6fbdec', '#d8f0f8', '#94c97b', '#5fae55', '#2f7d3c'], [1050, '#83bfe6', '#ffe6b5', '#97bd72', '#64a052', '#326f3a'], [1180, '#7a5fa8', '#ff9462', '#735a7c', '#4f4467', '#30304f'], [1260, '#2a2c66', '#8a4f86', '#38366a', '#282a55', '#1a1c3f'], [1380, '#10142f', '#262a56', '#1d214a', '#15183a', '#0d1029']]
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mieszaj = (a, b, t) => `rgb(${rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t)).join(' ')})`
const niebo = $('[data-niebo]'), suwak = $('[data-godzina]'), teraz = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Warsaw', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map((p) => [p.type, p.value]))
const dzis = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(teraz.weekday); let dzien = dzis
function pokaz() {
  const m = +suwak.value, i = Math.min(PORY.length - 2, PORY.findLastIndex((p) => p[0] <= m)), [a, b] = [PORY[i], PORY[i + 1]], t = (m - a[0]) / (b[0] - a[0]), k = (n) => mieszaj(a[n], b[n], t)
  $('[data-n0]').setAttribute('stop-color', k(1)); $('[data-n1]').setAttribute('stop-color', k(2)); [0, 1, 2].forEach((n) => $(`[data-w="${n}"]`).setAttribute('fill', k(3 + n)))
  const f = (m - 340) / 860, pol = Math.min(650, 450 * niebo.clientWidth / niebo.clientHeight - 90), x = 800 + (f * 2 - 1) * pol, y = 690 - Math.sin(Math.max(-.2, Math.min(1.2, f)) * Math.PI) * 520, zach = Math.min(1, Math.max(0, (y - 260) / 330))
  for (const [s, o] of [['[data-slonce]', 1], ['[data-poswiata]', .35]]) { const e = $(s); e.setAttribute('cx', x); e.setAttribute('cy', y); e.setAttribute('fill', mieszaj('#fff4c2', '#ff8a4a', zach)); e.setAttribute('opacity', o) }
  const noc = m < 420 ? (420 - m) / 100 : (m - 1170) / 110; $('[data-gwiazdy]').setAttribute('opacity', Math.max(0, Math.min(1, noc))); $('[data-okna]').setAttribute('fill', noc > .1 ? '#ffd968' : '#48697a')
  const ciemno = m < 420 || m > 1090; $('.dzien').classList.toggle('ciemno', ciemno)
  const [od, doo] = OTWARTE[dzien], otw = m >= od && m < doo
  $('[data-tytul]').innerHTML = `${dzien === dzis ? 'Dziś' : DNI[dzien]} <span>${godz(od)}–${godz(doo)}</span>`
  $('[data-stan]').textContent = `${godz(m)}. ${otw ? 'Dzwoń, jesteśmy.' : m < od ? `Zaczynamy o ${godz(od)}.` : 'Na dziś koniec, zadzwoń rano.'}`
  suwak.setAttribute('aria-valuetext', `${godz(m)}, ${otw ? 'otwarte' : 'zamknięte'}`); document.querySelectorAll('[data-d]').forEach((g) => g.setAttribute('aria-pressed', +g.dataset.d === dzien))
}
const ulozDom = () => document.querySelectorAll('[data-dom]').forEach((g) => g.setAttribute('transform', `translate(${niebo.clientWidth < niebo.clientHeight ? -250 : 0} 0)`)); ulozDom(); addEventListener('resize', () => { ulozDom(); pokaz() })
suwak.value = Math.max(300, Math.min(1380, teraz.hour * 60 + +teraz.minute))
suwak.addEventListener('input', pokaz); $('[data-dni]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { dzien = +b.dataset.d; pokaz() } }); pokaz()
