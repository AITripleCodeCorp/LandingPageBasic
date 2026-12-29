import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/zielony.js'
import { ogrod } from '../../src/firmy/zielony-rosliny.js'

const $ = (s) => document.querySelector(s)
$('[data-uslugi]').innerHTML = Object.entries(uslugi).filter(([k]) => k !== 'projekt').map(([, [a, b]]) => `<div><dt>${bezSierot(a)}</dt><dd>${bezSierot(b)}</dd></div>`).join('')
wspolne(firma)

$('[data-kolor]').innerHTML = ogrod()
// Szkic: te same kształty z drżącą kreską i drugim, przesuniętym pociągnięciem ołówka
const podpis = (x, y, t, strzalka, k = 'middle') => `<text x="${x}" y="${y}" text-anchor="${k}">${t}</text><path d="${strzalka}"/>`
$('[data-szkic]').innerHTML = `<filter id="reka" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".013" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>
  <g filter="url(#reka)"><g class="olowek">${ogrod(true)}</g></g>
  <g class="podpisy">${podpis(560, 700, 'nawadnianie', 'M562 712q8 26 2 44m-9-9l9 11 8-12')}${podpis(130, 610, 'cięcie drzew', 'M150 574q14-44 52-58m-16-4l18 3-7 17')}${podpis(540, 912, 'trawnik', '')}${podpis(1210, 640, 'zbiornik wodny', 'M1210 652q-14 26-8 44m-10-9l10 11 8-13')}${podpis(1330, 290, 'formowany żywopłot', 'M1330 302q-8 22-26 34m2-15l-4 17 17-2')}</g>`
const suwak = $('[data-suwak]'), projekt = $('[data-projekt]')
const ustaw = () => projekt.style.setProperty('--x', `${suwak.value}%`)
suwak.addEventListener('input', ustaw)
if (innerWidth <= 800) { suwak.value = 64; document.querySelectorAll('.projekt svg[viewBox="0 0 1600 1000"]').forEach((s) => s.setAttribute('viewBox', '250 0 714 1000')) } // na telefonie kadr na drzewo i ścieżkę
ustaw()
