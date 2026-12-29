import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/alejka.js'

const $ = (s) => document.querySelector(s)
const OD = 1974, TERAZ = 2026
const GODY = { 1: 'papierowe', 5: 'drewniane', 10: 'cynowe', 15: 'kryształowe', 20: 'porcelanowe', 25: 'srebrne', 30: 'perłowe', 35: 'koralowe', 40: 'rubinowe', 45: 'szafirowe', 50: 'złote' }
const odmiana = (l) => (l === 1 ? 'rok' : l % 10 > 1 && l % 10 < 5 && (l < 10 || l > 20) ? 'lata' : 'lat')
// Kwiat ma 52 płatki w trzech kręgach. Zostaje tyle, ile lat minęło od ślubu.
const KREGI = [[10, 205, 74, '#ffc52e', '#43190f'], [18, 330, 64, '#ff7a1f', '#ffc52e'], [24, 478, 66, '#ff9fb6', '#e8482b']]
let nr = 0
const platki = KREGI.map(([ile, r, w, k, s]) => Array.from({ length: ile }, (_, i) => `<g transform="rotate(${(i / ile) * 360})"><g class="pl" data-nr="${nr++}"><path d="M0-60C${-w * .5} ${-r * .5} ${-w} ${-r * .72} ${-w * .82} ${-r * .88}Q${-w * .5} ${-r} 0 ${-r}Q${w * .5} ${-r} ${w * .82} ${-r * .88}C${w} ${-r * .72} ${w * .5} ${-r * .5} 0-60z" fill="${k}" stroke="#43190f" stroke-width="5"/><path d="M0 ${-r * .52}Q${-w * .42} ${-r * .8} 0 ${-r * .88}Q${w * .42} ${-r * .8} 0 ${-r * .52}z" fill="${s}"/></g></g>`).join(''))
$('[data-kwiat]').innerHTML = platki.reverse().join('') + '<circle r="86" fill="#fff0d6" stroke="#43190f" stroke-width="5"/><circle r="52" fill="#e8482b"/><circle r="24" fill="#fff0d6"/>'
const wszystkie = [...document.querySelectorAll('.pl')]
const suwak = $('#rok')
function ustaw() {
  const rok = +suwak.value, l = TERAZ - rok
  $('[data-rok]').textContent = rok; suwak.style.setProperty('--ile', (rok - OD) / (TERAZ - OD))
  wszystkie.forEach((p) => p.classList.toggle('jest', +p.dataset.nr < l))
  $('[data-gody]').innerHTML = !l ? 'To świeża sprawa. Pierwsza rocznica dopiero przed Wami.' : `W 2026 ${l === 1 ? 'minął' : l % 10 > 1 && l % 10 < 5 && (l < 10 || l > 20) ? 'minęły' : 'minęło'} ${l}&nbsp;${odmiana(l)}${GODY[l] ? `, czyli gody ${GODY[l]}` : ''}. ${rok === OD ? 'Od tego samego roku znają nas w Tarnowie.' : 'Tyle płatków ma ten kwiat.'}`
}
suwak.addEventListener('input', ustaw); ustaw()

// Tapeta z kwiatami z lat siedemdziesiątych, każda usługa ma swoje kolory
const mod = (x, y, r, a, b, c) => `<g transform="translate(${x} ${y})">${Array.from({ length: 8 }, (_, i) => `<ellipse cy="${-r * .62}" rx="${r * .29}" ry="${r * .4}" transform="rotate(${i * 45})" fill="${a}"/>`).join('')}<circle r="${r * .42}" fill="${b}"/><circle r="${r * .2}" fill="${c}"/></g>`
const TAPETY = { slub: ['#ff9fb6', '#fff0d6', '#e8482b', '#ffc52e'], okazje: ['#ffc52e', '#ff7a1f', '#fff0d6', '#e8482b'], pozegnanie: ['#fff0d6', '#e3cfae', '#43190f', '#fff0d6'], dostawa: ['#ff7a1f', '#ffc52e', '#43190f', '#fff0d6'] }
$('[data-uslugi]').innerHTML = Object.entries(uslugi).map(([id, [t, o]]) => { const [tlo, a, b, c] = TAPETY[id]; return `<article style="--t: ${tlo}"><svg aria-hidden="true"><defs><pattern id="t-${id}" width="220" height="220" patternUnits="userSpaceOnUse">${mod(55, 55, 66, a, b, c)}${mod(165, 165, 66, a, b, c)}${mod(165, 55, 34, b, c, a)}${mod(55, 165, 34, b, c, a)}</pattern></defs><rect width="100%" height="100%" fill="url(#t-${id})"/></svg><div><h3>${t}</h3><p>${bezSierot(o)}</p></div></article>` }).join('')
wspolne(firma)
