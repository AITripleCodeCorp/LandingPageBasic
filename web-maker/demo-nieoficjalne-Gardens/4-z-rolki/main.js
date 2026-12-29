import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/gardens.js'
import { petla, plotno2d, los, miedzy } from '../../src/ruch.js'

const $ = (s) => document.querySelector(s)
$('[data-uslugi]').innerHTML = ['rabaty', 'nawadnianie', 'tarasy', 'oswietlenie', 'krety', 'odwodnienie', 'skarpy', 'pielegnacja'].map((k) => `<li><h3>${bezSierot(uslugi[k][0])}</h3><p>${bezSierot(uslugi[k][1])}</p></li>`).join('')
wspolne(firma)

const KAT = -.14, c = $('[data-plotno]') // pasy leżą lekko ukośnie
let w = 0, h = 0, dl = 0, wys = 0, pasy = [], ziemia, darn = [], od = 0, teraz = 0, spokoj = matchMedia('(prefers-reduced-motion: reduce)').matches, myszX = -999, myszY = -999
const x = plotno2d(c, (a, b) => {
  w = a; h = b; const n = w > 800 ? 6 : 7; dl = w * Math.cos(KAT) + h * Math.sin(-KAT) + 80; wys = (h * Math.cos(KAT) + w * Math.sin(-KAT)) / n + 1
  pasy = Array.from({ length: n }, (_, i) => ({ y: i * wys, start: .15 + [0, .5, .2, .85, .4, .95, .7][i] * 1.2, czas: 3.1 + los(i) * 1.1 }))
  const plotno = (sz, wy) => Object.assign(document.createElement('canvas'), { width: Math.ceil(sz), height: Math.ceil(wy) })
  ziemia = plotno(w, h); let g = ziemia.getContext('2d'); g.fillStyle = '#5d3c25'; g.fillRect(0, 0, w, h)
  for (let i = 0; i < w * h / 160; i++) { const r = 1 + los(i) ** 3 * 9; g.fillStyle = ['rgba(40,22,10,.5)', 'rgba(130,90,58,.5)', 'rgba(88,58,36,.7)'][i % 3]; g.beginPath(); g.ellipse(los(i + .3) * w, los(i + .7) * h, r, r * .7, los(i) * 3, 0, 7); g.fill() }
  darn = [0, 1].map((k) => { const p = plotno(dl + 40, wys + 26), q = p.getContext('2d'); q.fillStyle = k ? '#3f8f35' : '#4a9d3c'; q.fillRect(0, 10, dl + 40, wys); q.lineWidth = 1.6; q.lineCap = 'round'
    for (let i = 0; i < dl * wys / 34; i++) { const px = los(i + k * .41) * (dl + 40), t = los(i + .19 + k), py = 12 + t * (wys + 6), hh = 7 + los(i + .53) * 10; q.strokeStyle = ['#2c7029', '#5fb548', '#82cc5c', '#367f2f'][i % 4]; q.beginPath(); q.moveTo(px, py); q.quadraticCurveTo(px + 1, py - hh * .6, px + (los(i + .87) - .5) * 9, py - hh); q.stroke() } return p })
})
c.parentElement.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); myszX = e.clientX - r.left; myszY = e.clientY - r.top })
c.parentElement.addEventListener('pointerleave', () => { myszX = -999 })
function rolka(px, y, r, i) { // zwój widziany z góry, z darnią od spodu
  const g = x.createLinearGradient(px - r, 0, px + r, 0); g.addColorStop(0, '#3b2412'); g.addColorStop(.32, '#7c5231'); g.addColorStop(.62, '#8e6140'); g.addColorStop(1, '#33200f')
  x.fillStyle = 'rgba(20,10,4,.42)'; x.beginPath(); x.roundRect(px - r * .5, y + 8, r * 2, wys - 4, r * .5); x.fill()
  x.fillStyle = g; x.beginPath(); x.roundRect(px - r, y + 1, r * 2, wys - 2, [r * .35]); x.fill()
  x.strokeStyle = 'rgba(30,16,6,.5)'; x.lineWidth = 1.5; for (let k = 0; k < 16; k++) { const a = ((k * 23 + px * 1.1) % (r * 2)) - r, yy = y + 6 + los(k + i * 20) * (wys - 26); x.beginPath(); x.moveTo(px + a, yy); x.lineTo(px + a + 1, yy + 6 + los(k) * 14); x.stroke() }
  x.fillStyle = '#4a9d3c'; x.fillRect(px - r - 3, y + 4, 6, wys - 8)
}
let blask = 0
petla($('[data-rolki]'), (t, dt) => {
  if (!ziemia) return
  if (spokoj) od = -99
  const s = t - od; x.drawImage(ziemia, 0, 0, w, h); x.save(); x.rotate(KAT); x.translate(-h * Math.sin(-KAT) - 20, 0)
  pasy.forEach((p, i) => {
    const f = miedzy(p.start, p.start + p.czas, s); if (f <= 0) return
    const e = f < .5 ? 2 * f * f : 1 - (2 - 2 * f) ** 2 / 2, px = e * (dl + 120), y = p.y
    x.fillStyle = 'rgba(20,10,4,.35)'; x.fillRect(0, y + 6, px, wys); x.drawImage(darn[i % 2], 0, 0, Math.min(px, dl + 40), wys + 26, 0, y - 10, Math.min(px, dl + 40), wys + 26)
    if (f < 1) rolka(px, y, 20 + (1 - e) * Math.min(46, w * .05), i)
  })
  x.restore()
  // Wiatr: jaśniejsze smugi płyną po gotowej trawie
  blask += ((s > 4.6 ? 1 : 0) - blask) * Math.min(1, dt * 1.2 || (spokoj ? 1 : 0))
  if (blask > .01) { x.globalCompositeOperation = 'soft-light'; for (let k = 0; k < 5; k++) { const px = ((t * 95 + k * w * .32) % (w * 1.6)) - w * .3, g = x.createLinearGradient(px, 0, px + w * .2, w * .09); g.addColorStop(0, 'rgba(255,255,210,0)'); g.addColorStop(.5, `rgba(255,255,200,${.55 * blask})`); g.addColorStop(1, 'rgba(255,255,210,0)'); x.fillStyle = g; x.beginPath(); for (let y = 0; y <= h; y += 24) x.lineTo(px - y * .3 + Math.sin(y * .012 + t * .9 + k) * 34, y); for (let y = h; y >= 0; y -= 24) x.lineTo(px + w * .2 - y * .3 + Math.sin(y * .014 + t * .8 + k * 2) * 40, y); x.fill() } const m = x.createRadialGradient(myszX, myszY, 0, myszX, myszY, 170); m.addColorStop(0, `rgba(255,255,200,${.7 * blask})`); m.addColorStop(1, 'rgba(255,255,200,0)'); x.fillStyle = m; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over' }
  teraz = t
})
$('[data-odnowa]').addEventListener('click', () => { spokoj = false; od = teraz; blask = 0 })
