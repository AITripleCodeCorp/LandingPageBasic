import { wspolne, bezSierot, link } from '../../src/firma.js'
import { firma, kobido, masaze, BOOKSY } from '../../src/firmy/thai.js'
import { twarz } from '../../src/firmy/thai-rysunki.js'

const $ = (s) => document.querySelector(s)
// Kierunki ruchów dłoni: prawa strona twarzy, lewa to odbicie
const RUCHY = {
  ikigai: ['M14-60C40-78 78-78 112-62', 'M34 62C62 70 92 58 112 34', 'M20 186C62 172 92 138 110 96', 'M14-120C44-128 78-122 102-104'],
  sakura: ['M50 150C74 120 92 82 104 40', 'M36 100C60 80 82 48 96 8', 'M30-50C44-84 58-112 62-140', 'M8 196C52 186 86 150 106 104'],
  kaizen: ['M62 92a20 20 0 1 0 20-30 22 22 0 0 0-26 24', 'M44-92a18 18 0 1 0 20-24 20 20 0 0 0-24 20', 'M58 158a15 15 0 1 0 16-22 17 17 0 0 0-20 18'],
  geisha: ['M22-66C38-108 50-128 56-160', 'M50-52C70-88 84-108 92-128', 'M38 72C64 62 88 40 106 10', 'M78 112C92 92 102 72 110 48', 'M10-70C14-108 16-130 14-160'],
}
const KOLORY = { ikigai: ['#a9d8f5', '#0e3a63'], sakura: ['#ffc4cf', '#7c1238'], kaizen: ['#c4dfa2', '#23421a'], geisha: ['#ffd84a', '#5a2a05'] }
$('[data-skory]').innerHTML = kobido.map((k) => `<button type="button" data-id="${k.id}">${k.skora}</button>`).join('')
$('[data-masaze]').innerHTML = masaze.map((m) => `<li><h3>${m.nazwa}</h3><p>${bezSierot(m.opis)}</p><b>${m.ceny[0][0]}&nbsp;min, ${m.ceny[0][1]}&nbsp;zł</b></li>`).join('')
wspolne(firma)

function wybierz(id) {
  const k = kobido.find((x) => x.id === id), [tlo, tusz] = KOLORY[id], ruchy = RUCHY[id].map((d, i) => `<path d="${d}" pathLength="1" style="--o: ${i * .16}s"/>`).join('')
  const s = $('[data-kobido]').style; s.setProperty('--t', tlo); s.setProperty('--c', tusz)
  document.querySelectorAll('[data-skory] button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === id))
  $('[data-twarz]').innerHTML = `<g class="kontur">${twarz()}</g><g class="ruchy">${ruchy}<g transform="scale(-1 1)">${ruchy}</g></g>`
  $('[data-wynik]').innerHTML = `<p class="efekt">${k.efekt}</p><h2>${k.nazwa}</h2><p>${bezSierot(k.opis)}</p><dl>${k.ceny.map(([m, zl]) => `<div><dt>${m}&nbsp;min</dt><dd>${zl}&nbsp;zł</dd></div>`).join('')}</dl>${link('Umów wizytę', BOOKSY, 'btn')}`
}
$('[data-skory]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) wybierz(b.dataset.id) })
wybierz('sakura')
