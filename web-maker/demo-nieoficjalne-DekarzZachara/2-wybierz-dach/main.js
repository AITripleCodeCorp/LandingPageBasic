import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/zachara.js'
import { dom, KOLORY, KSZTALTY, POKRYCIA } from '../../src/firmy/zachara-dom.js'
import { rysownik } from '../../src/bryly.js'
import { petla } from '../../src/ruch.js'

const $ = (s) => document.querySelector(s), stan = { ksztalt: 'dwuspadowy', pokrycie: 'dachowka', kolor: 'ceglasty' }
$('[data-ksztalt]').innerHTML = Object.entries(KSZTALTY).map(([k, n]) => `<button type="button" data-ksztalt="${k}"><svg viewBox="0 0 60 34" aria-hidden="true"><path d="${{ dwuspadowy: 'M4 20L30 4l26 16M10 18v14h40V18', kopertowy: 'M4 20L20 6h20l16 14ZM10 20v12h40V20', plaski: 'M8 12h44M10 12v20h40V12' }[k]}"/></svg>${n}</button>`).join('')
$('[data-pokrycie]').innerHTML = Object.entries(POKRYCIA).map(([k, n]) => `<button type="button" data-pokrycie="${k}">${n}</button>`).join('')
$('[data-kolor]').innerHTML = Object.entries(KOLORY).map(([k, [n, c]]) => `<button type="button" data-kolor="${k}" aria-label="${n}" title="${n}" style="--k: rgb(${c.map((v) => Math.round(v * 255)).join(' ')})"></button>`).join('')
$('[data-uslugi]').innerHTML = Object.values(uslugi).map(([a, b]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

const c = $('[data-dom]'), waski = matchMedia('(max-width: 900px)'), spokojnie = matchMedia('(prefers-reduced-motion: reduce)'), rysuj = rysownik(c, dom(stan), { zasieg: [6, 11] })
let etap = 99, kat = .6, cel = .6, chwyt = null
function zaznacz() {
  for (const p of ['ksztalt', 'pokrycie', 'kolor']) document.querySelectorAll(`button[data-${p}]`).forEach((b) => b.setAttribute('aria-pressed', b.dataset[p] === stan[p]))
  $('div[data-pokrycie]').classList.toggle('nieczynne', stan.ksztalt === 'plaski'); document.querySelectorAll('button[data-pokrycie]').forEach((b) => { b.disabled = stan.ksztalt === 'plaski' })
}
function buduj(od) { rysuj?.zmien(dom(stan)); etap = spokojnie.matches ? 99 : od; klatka(0, 0) }
function klatka(t, dt) {
  if (!rysuj) return
  etap = etap > 4.7 ? 99 : etap + dt * 1.15; kat += (cel - kat) * .1; const p = c.clientWidth / c.clientHeight, w = waski.matches
  rysuj({ slonce: [.35, .8, .6], etap, obrot: kat + (chwyt === null ? Math.sin(t * .3) * .12 : 0), nachylenie: .3, odleglosc: w ? 15.5 / Math.min(1, p * .84) : 17 / Math.min(1, p / 1.5), cel: [0, 2.15, 0], kreska: .4, przesun: w ? [0, 0] : [.36, -.03], ziemia: [1, .773, .227], cien: [.85, .65, .2] })
}
$('.panel').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.matches('[data-zloz]')) return buduj(.6); const zm = Object.keys(b.dataset)[0]; stan[zm] = b.dataset[zm]; zaznacz(); buduj(zm === 'ksztalt' ? .9 : 2.6) })
c.addEventListener('pointerdown', (e) => { chwyt = [e.clientX, cel]; c.setPointerCapture(e.pointerId) })
c.addEventListener('pointermove', (e) => { if (chwyt) cel = chwyt[1] - (e.clientX - chwyt[0]) * .008 }); for (const z of ['pointerup', 'pointercancel']) c.addEventListener(z, () => { chwyt = null })
zaznacz(); petla($('[data-wybor]'), klatka, null); addEventListener('resize', () => klatka(0, 0))
if (!rysuj) c.outerHTML = `<img class="zastepczy" src="${import.meta.env.BASE_URL}img/zachara/dom.webp" alt="Model domu z dachem z dachówki">`
