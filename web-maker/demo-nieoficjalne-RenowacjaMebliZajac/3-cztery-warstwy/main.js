import { wspolne } from '../../src/firma.js'
import { firma } from '../../src/firmy/zajac.js'
import { piramida, sloje } from '../../src/firmy/zajac-meble.js'

const $ = (s) => document.querySelector(s)
const los = (i) => { const x = Math.sin(i * 53.3) * 43758.5; return x - Math.floor(x) }
const dziury = (w, h, ile) => Array.from({ length: ile }, (_, i) => `<circle cx="${(w * (.08 + los(i) * .84)).toFixed(0)}" cy="${(h * (.1 + los(i + 40) * .8)).toFixed(0)}" r="${(3 + los(i + 9) * 4).toFixed(1)}"/>`).join('')
// Faktury czterech warstw, ta sama w rzucie z góry i w dużym przekroju
const FAKTURA = {
  wosk: { tlo: '#efb93f', znaki: (w, h) => `<g fill="none" stroke="#fff3cf" stroke-linecap="round" opacity=".55">${sloje(0, 0, w, h, 5, 21).replace(/stroke-width="[^"]*"/g, `stroke-width="${h * .05}"`)}</g>` },
  politura: { tlo: '#b8431a', znaki: (w, h) => `<g fill="#ffd9b8"><path d="M${w * .1} 0h${w * .16}l${-h * .6} ${h}H${w * .1 - h * .6}z" opacity=".34"/><path d="M${w * .3} 0h${w * .03}l${-h * .6} ${h}h${-w * .03}z" opacity=".34"/><path d="M${w * .68} 0h${w * .22}l${-h * .6} ${h}h${-w * .22}z" opacity=".2"/></g>` },
  fornir: { tlo: '#8d4a22', znaki: (w, h, ile) => `<g fill="none" stroke="#4f220b" opacity=".75">${Array.from({ length: ile }, (_, i) => `<svg x="${i * w / ile}" width="${w / ile}" height="${h}" viewBox="0 0 ${w / ile} ${h}">${piramida(w / ile / 2, h, w / ile * 1.4, h * 1.02, 22, i % 2 + 2)}</svg>`).join('')}</g><path d="${Array.from({ length: ile - 1 }, (_, i) => `M${(i + 1) * w / ile} 0v${h}`).join('')}" stroke="#4f220b" stroke-width="2"/>` },
  drewno: { tlo: '#d9a566', znaki: (w, h) => `<g fill="none" stroke="#a56f35" opacity=".7">${Array.from({ length: 26 }, (_, i) => `<ellipse cx="${w * .62}" cy="${h * 1.25}" rx="${(i + 1) * w * .034 + los(i) * 9}" ry="${(i + 1) * h * .062 + los(i + 5) * 7}" stroke-width="${(1.5 + los(i + 3) * 4).toFixed(1)}"/>`).join('')}</g><g fill="#4f2a0f">${dziury(w, h, 22)}</g>` },
}
// Blat z lotu ptaka: cztery płyty w izometrii, od wosku na górze do drewna na dole
const PLYTY = [['wosk', 12], ['politura', 12], ['fornir', 18], ['drewno', 58]]
$('[data-stos]').innerHTML = `<defs>${PLYTY.map(([id]) => `<clipPath id="k-${id}"><path d="M0 0h400v400H0z"/></clipPath>`).join('')}</defs>` + PLYTY.map(([id, gr], i) => ({ id, gr, y: 14 + i * 104 })).reverse().map(({ id, gr, y }, i) => `
  <a href="#${id}" class="plyta" style="--i: ${i}" aria-label="${{ wosk: 'Wosk', politura: 'Politura', fornir: 'Fornir', drewno: 'Drewno' }[id]}"><g transform="translate(20 ${y})">
    <path d="M0 115.5L200 231v${gr}L0 ${115.5 + gr}z" class="bok1 b-${id}"/><path d="M200 231L400 115.5v${gr}L200 ${231 + gr}z" class="bok2 b-${id}"/>
    <g transform="matrix(.5 .28875 -.5 .28875 200 0)" clip-path="url(#k-${id})"><path d="M0 0h400v400H0z" fill="${FAKTURA[id].tlo}"/>${FAKTURA[id].znaki(400, 400, 2)}</g></g>
    <path d="M428 ${y + 118 + gr / 2}h70" stroke="#22260e" stroke-width="2"/><text x="510" y="${y + 130 + gr / 2}">${{ wosk: 'Wosk', politura: 'Politura', fornir: 'Fornir', drewno: 'Drewno' }[id]}</text></a>`).join('')
document.querySelectorAll('.warstwa').forEach((s) => {
  const f = FAKTURA[s.id]
  s.style.backgroundColor = f.tlo
  s.insertAdjacentHTML('afterbegin', `<svg class="faktura" viewBox="0 0 1440 ${s.id === 'drewno' ? 640 : 420}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${f.znaki(1440, s.id === 'drewno' ? 640 : 420, 4)}</svg>`)
})
wspolne(firma)
