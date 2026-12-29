import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/filbud.js'
import * as P from '../../src/firmy/filbud-pokoj.js'
import { petla, miedzy, gladko } from '../../src/ruch.js'

const $ = (s) => document.querySelector(s), svg = $('[data-pokoj]'), suwak = $('[data-suwak]')
$('[data-uslugi]').innerHTML = Object.values(uslugi).map(([a, b]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

const maska = (id) => `<clipPath id="${id}"><rect x="-200" y="-200" width="0" height="1400"/></clipPath>`
svg.innerHTML = `<defs>${maska('gladz')}${maska('farba')}<clipPath id="wylewka"><rect x="-300" y="600" width="2200" height="0"/></clipPath></defs>${P.beton()}
  <g clip-path="url(#gladz)">${P.sciany('#f3f2ee')}</g><g clip-path="url(#farba)">${P.sciany('#7fb0aa')}</g>
  <g clip-path="url(#wylewka)">${P.podloga('#c9c8c3')}</g><g data-deski>${P.deski('#c99a63')}</g>
  <g data-stelaz>${P.stelaz()}</g><g data-sufit>${P.sufit('#f1f0ec')}${P.podwieszany(true)}</g>
  <g data-zarowka><path d="M800 0V296" stroke="#33383b" stroke-width="5"/><circle cx="800" cy="312" r="19" fill="#ffe9a8"/></g>${P.okno()}<g data-slonce></g>
  <g data-paca><rect x="-26" y="-74" width="20" height="148" rx="4" fill="#59646b"/><path d="M-16 0h-62" stroke="#8a4f2a" stroke-width="20" stroke-linecap="round"/></g>
  <g data-walek><rect x="-24" y="-66" width="46" height="132" rx="16" fill="#5f938c"/><path d="M0-66v-22h-54V92" stroke="#33383b" stroke-width="9" fill="none"/><path d="M-54 92v170" stroke="#e2703f" stroke-width="20" stroke-linecap="round"/></g>
  ${P.meble()}<rect data-noc x="-1000" y="-600" width="3600" height="2200" fill="#101b3a" style="pointer-events: none"/>`
const deski = [...svg.querySelectorAll('[data-deski] path')], sprzety = [...svg.querySelectorAll('[data-mebel]')], q = (s) => svg.querySelector(s)
const ETAPY = [[0, 'Goły beton'], [.07, 'Wylewka'], [.2, 'Sufit podwieszany'], [.36, 'Gładź'], [.52, 'Malowanie'], [.68, 'Panele'], [.84, 'Można mieszkać']]
const CZAS = 17, KONIEC = 5
function pokaz(p, t) {
  q('#wylewka rect').setAttribute('height', miedzy(.08, .19, p) * 420)
  const st = miedzy(.2, .27, p), su = gladko(miedzy(.28, .35, p)); q('[data-stelaz]').style.opacity = st; q('[data-sufit]').style.cssText = `opacity: ${su ? 1 : 0}; transform: translateY(${(1 - su) * -330}px)`; q('[data-zarowka]').style.opacity = 1 - st
  const sciana = (id, narz, a, b) => { const f = miedzy(a, b, p), x = -100 + f * 1800; q(`#${id} rect`).setAttribute('width', f ? x + 200 : 0); q(narz).style.cssText = `opacity: ${f > 0 && f < 1 ? 1 : 0}; transform: translate(${x}px, ${400 + Math.sin(f * 60) * 150}px)` }
  sciana('gladz', '[data-paca]', .36, .51); sciana('farba', '[data-walek]', .52, .67)
  const f = miedzy(.68, .83, p); deski.forEach((d) => { const e = miedzy(+d.dataset.p * .85, +d.dataset.p * .85 + .15, f); d.style.cssText = `opacity: ${e}; transform: translateY(${(1 - e) * 60}px)` })
  sprzety.forEach((m, i) => { const e = miedzy(.84 + i * .02, .9 + i * .02, p), s = e < 1 ? 1 - (1 - e) ** 3 : 1; m.style.cssText = `opacity: ${Math.min(1, e * 4)}; transform: translateY(${(1 - s) * -420}px)` })
  // Dni mijają: słońce wędruje po podłodze, a między dniami robi się ciemniej
  const d = p < 1 ? (p * 12) % 1 : .45; q('[data-slonce]').innerHTML = P.slonce(d * 2 - 1); q('[data-slonce]').style.opacity = Math.sin(d * Math.PI) * .42; q('[data-noc]').style.opacity = p < 1 && t ? Math.abs(d - .5) ** 3 * 2.6 : 0
  const e = ETAPY.findLast((k) => k[0] <= p)[1]; if ($('[data-etap]').textContent !== e) $('[data-etap]').textContent = e
  suwak.setAttribute('aria-valuetext', e)
}
const spokoj = matchMedia('(prefers-reduced-motion: reduce)').matches; let zegar = spokoj ? CZAS : 0, trzyma = false
const ruch = petla($('[data-remont]'), (t, dt) => { if (!trzyma) { zegar += dt; if (zegar > CZAS + KONIEC) zegar = 0; suwak.value = Math.min(1, zegar / CZAS) * 1000 } pokaz(Math.min(1, zegar / CZAS), dt) })
suwak.addEventListener('input', () => { trzyma = true; zegar = suwak.value / 1000 * CZAS; if (ruch.stoi) ruch.raz() }); for (const z of ['change', 'pointerup']) suwak.addEventListener(z, () => { trzyma = false })
