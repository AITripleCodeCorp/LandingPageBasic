import { wspolne, bezSierot, kopiuj } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/meblarnia.js'
import { stol } from '../../src/firmy/meblarnia-modele.js'
import { rysownik } from '../../src/bryly.js'

const $ = (s) => document.querySelector(s)
$('[data-uslugi]').innerHTML = uslugi.filter((u) => !/^Stoł|^Stolik/.test(u)).map((u) => `<li>${u}</li>`).join('')
wspolne(firma)

const stan = { d: 180, s: 90, h: 75, nogi: 'rama' }
const SUWAKI = { d: ['Długość', 80, 300, 5], s: ['Szerokość', 50, 120, 5], h: ['Wysokość', 35, 110, 1] }
const NOGI = { rama: ['Rama', 'nogi z prostych ram', 'M5 5H27V27H5z'], x: ['Krzyż', 'nogi na krzyż', 'M4 5H28M6 5L26 27M26 5L6 27'], trapez: ['Trapez', 'nogi w trapez', 'M4 5H28L22 27H10z'], pajak: ['Pająk', 'nogi rozchodzące się od środka', 'M13 5L3 27M19 5L29 27M14 5L11 22M18 5L21 22M11 5H21'] }
$('[data-suwaki]').innerHTML = Object.entries(SUWAKI).map(([k, [n, min, max, krok]]) => `<div><label for="w-${k}">${n}</label><output for="w-${k}" data-w="${k}"></output><input type="range" id="w-${k}" min="${min}" max="${max}" step="${krok}" value="${stan[k]}" data-k="${k}"></div>`).join('')
$('[data-nogi]').innerHTML = Object.entries(NOGI).map(([k, [n, , r]]) => `<label><input type="radio" name="nogi" value="${k}"${k === stan.nogi ? ' checked' : ''}><svg viewBox="0 0 32 32" aria-hidden="true"><path d="${r}"/></svg>${n}</label>`).join('')

const plotno = $('[data-stol]'), waski = matchMedia('(max-width: 800px)')
const POMARANCZ = { kolor: [1.25, .5, .12], drewno: false }
function zModelem() {
  const [d, s, h] = [stan.d / 100, stan.s / 100, stan.h / 100], m = stol({ d, s, h, nogi: stan.nogi }), z = s / 2 + .16, x = d / 2 + .16, g = .009
  const kreska = (a, b, w) => { m.belka(a, b, g, g, POMARANCZ); for (const p of [a, b]) m.belka(p.map((v, i) => v - w[i] * .05), p.map((v, i) => v + w[i] * .05), g, g, POMARANCZ) }
  kreska([-d / 2, .01, z], [d / 2, .01, z], [0, 0, 1]); kreska([x, .01, -s / 2], [x, .01, s / 2], [1, 0, 0]); kreska([-x, .01, z], [-x, h, z], [1, 0, 0])
  return [m, { d: [0, .01, z + .13], s: [x + .16, .01, 0], h: [-x - .15, h / 2, z] }]
}
let [m, miejsca] = zModelem()
const rysuj = rysownik(plotno, m, { zasieg: [5, 9] })
let obrot = .52, trzymam = null, czeka = false
function klatka() {
  czeka = false
  const p = plotno.clientWidth / plotno.clientHeight
  rysuj({ obrot, nachylenie: .33, odleglosc: (3.3 + Math.max(stan.d, stan.h * 1.5) / 78) * Math.max(1, 1.12 / p), cel: [0, .42, 0], kat: 30, ziemia: [.153, .161, .173], cien: [.55, .55, .55], otoczenie: [.74, .74, .78], blask: [.62, .56, .48], kreska: .7 })
  for (const [k, pkt] of Object.entries(miejsca)) { const [x, y] = rysuj.rzut(pkt), e = $(`[data-miara=${k}]`); e.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`; e.textContent = `${stan[k]}` }
}
const popros = () => { if (rysuj && !czeka) { czeka = true; requestAnimationFrame(klatka) } }

let tresc = ''
function odswiez() {
  [m, miejsca] = zModelem(); rysuj?.zmien(m); popros()
  const nazwa = stan.h <= 52 ? 'Stolik kawowy' : stan.h >= 90 ? 'Wysoki stół' : 'Stół'
  $('[data-nazwa]').textContent = `${nazwa} na wymiar`
  for (const k of ['d', 's', 'h']) { $(`[data-w=${k}]`).textContent = `${stan[k]} cm`; const [, min, max] = SUWAKI[k]; $(`#w-${k}`).style.setProperty('--ile', (stan[k] - min) / (max - min)) }
  tresc = `Dzień dobry! Proszę o wycenę: ${nazwa.toLowerCase()} ${stan.d} × ${stan.s} cm, wysokość ${stan.h} cm, ${NOGI[stan.nogi][1]}.`
  $('[data-wiadomosc]').innerHTML = bezSierot(tresc).replace(/ cm/g, '&nbsp;cm').replace(/ × /g, '&nbsp;×&nbsp;'); $('[data-sms]').href = `sms:+48501458595?body=${encodeURIComponent(tresc)}`
}
$('[data-suwaki]').addEventListener('input', (e) => { stan[e.target.dataset.k] = +e.target.value; odswiez() })
$('[data-nogi]').addEventListener('change', (e) => { stan.nogi = e.target.value; odswiez() })
$('[data-kopiuj]').addEventListener('click', (e) => kopiuj(e.currentTarget, tresc))
plotno.addEventListener('pointerdown', (e) => { trzymam = [e.clientX, obrot]; plotno.setPointerCapture(e.pointerId) })
plotno.addEventListener('pointermove', (e) => { if (trzymam) { obrot = trzymam[1] - (e.clientX - trzymam[0]) / 160; popros() } })
for (const z of ['pointerup', 'pointercancel']) plotno.addEventListener(z, () => { trzymam = null })
if (!rysuj) $('.widok').innerHTML = `<img src="${import.meta.env.BASE_URL}img/meblarnia/stolik.webp" alt="Rysunek stolika ze stali i drewna" width="1440" height="1152">`
else new ResizeObserver(popros).observe(plotno)
odswiez()
