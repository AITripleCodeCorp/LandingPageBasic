import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi, pozostale, zycie } from '../../src/firmy/gancarek.js'

const $ = (s) => document.querySelector(s)
const los = (i) => { const x = Math.sin(i * 41.9) * 43758.5; return x - Math.floor(x) }
const mieszaj = (a, b, t) => `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * t)).join(' ')})`
// Jedna deseczka to miesiąc. Drewno ciemnieje od świeżego do wysezonowanego, dwa ostatnie lata są węższe, bo nie zawsze są potrzebne.
const deska = (i) => { const t = i / 119, r = los(i) * 30; return `<svg viewBox="0 0 60 40" preserveAspectRatio="none" style="--d: ${i}; background: ${mieszaj([250, 233, 190], [201, 135, 62], t)}"><g fill="none" stroke="${mieszaj([226, 196, 136], [139, 80, 28], t)}">${[0, 1, 2, 3, 4].map((k) => `<path d="M0 ${4 + k * 8 + los(i + k) * 4}q${20 + r / 3} ${(los(i * 2 + k) - .5) * 12} 60 ${(los(i * 3 + k) - .5) * 5}" stroke-width="${1 + los(i + k * 7) * 1.6}"/>`).join('')}</g></svg>` }
$('[data-lata]').innerHTML = Array.from({ length: 10 }, (_, r) => `<div class="rok${r > 7 ? ' moze' : ''}"><span>${r + 1}. rok</span>${Array.from({ length: 12 }, (_, m) => deska(r * 12 + m)).join('')}</div>`).join('')
  + `<div class="rok budowa"><span>Budowa</span>${[0, 1, 2].map((i) => `<svg viewBox="0 0 60 40" preserveAspectRatio="none" style="--d: ${122 + i}"><path d="M20 12c-3-8 9-10 10-1 1 7-3 13-1 19 2 7 11 5 9-2" fill="none" stroke="#2a0d03" stroke-width="3" stroke-linecap="round"/></svg>`).join('')}<b>Skrzypce gotowe</b></div>`
$('[data-uslugi]').innerHTML = [...Object.values(uslugi), ['Dla uczniów i rodziców', pozostale.slice(0, 2).map(([a, b]) => `${a} ${b}.`).join(' ')], ['Konsultacje', 'Doradzam, jak dbać o instrument, jaki wybrać dla dziecka i czy naprawa się opłaca. Drobne konsultacje są bezpłatne. Instrumenty też wyceniam.']].map(([a, b]) => `<div><dt>${bezSierot(a)}</dt><dd>${bezSierot(b)}</dd></div>`).join('')
$('[data-zycie]').innerHTML = zycie.map(([r, t]) => `<div><dt>${r}</dt><dd>${bezSierot(t)}</dd></div>`).join('')
wspolne(firma)
