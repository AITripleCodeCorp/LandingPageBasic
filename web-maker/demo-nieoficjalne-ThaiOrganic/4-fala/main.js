import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, masaze } from '../../src/firmy/thai.js'
import { petla, plotno2d, los } from '../../src/ruch.js'

const $ = (s) => document.querySelector(s), lomi = masaze.find((m) => m.id === 'lomi')
$('[data-ceny]').innerHTML = lomi.ceny.map(([min, zl]) => `<div><dt>${min}&nbsp;min</dt><dd>${zl}&nbsp;zł</dd></div>`).join('')
$('[data-masaze]').innerHTML = masaze.filter((m) => m !== lomi).map((m) => `<li><h3>${m.nazwa}</h3><p>${bezSierot(m.opis)}</p><b>${m.ceny[0][0]}&nbsp;min, ${m.ceny[0][1]}&nbsp;zł</b></li>`).join('')
wspolne(firma)

const c = $('[data-fale]'), napis = $('[data-oddech]')
const WDECH = 4, WYDECH = 6, WARSTWY = ['#f2836b', '#d9607a', '#a84a86', '#713f86', '#47316f', '#2a2352']
let w = 0, h = 0, mysz = .5
const x = plotno2d(c, (a, b) => { w = a; h = b })
addEventListener('pointermove', (e) => { mysz += (e.clientX / innerWidth - mysz) * .08 }, { passive: true })
const fala = (px, i, t, o) => { const u = px / 1000, a = (10 + i * 6) * (.55 + o * .75); return Math.sin(u * (7 - i * .55) + t * (.32 + i * .05) + i * 1.9) * a + Math.sin(u * (13 - i) - t * .4 + i) * a * .34 }
function kwiat(px, py, s, kat, t) { // pływający lotos ze światłem w środku
  const g = x.createRadialGradient(px, py - 10 * s, 0, px, py - 10 * s, 120 * s); g.addColorStop(0, 'rgba(255,226,150,.6)'); g.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = g; x.fillRect(px - 120 * s, py - 130 * s, 240 * s, 240 * s)
  x.save(); x.translate(px, py); x.rotate(kat); x.scale(s, s)
  for (const [katy, sk, kolor] of [[[-1.35, 1.35, -.95, .95, -.48, .48, 0], 1, '#f7a3b5'], [[-1.1, 1.1, -.66, .66, -.22, .22], .82, '#fcc9d0'], [[-.8, .8, -.4, .4, 0], .6, '#fff0dc']]) for (const k of katy) { x.save(); x.rotate(k); x.scale(sk, sk); x.beginPath(); x.moveTo(0, 6); x.bezierCurveTo(-15, -12, -13, -40, 0, -54); x.bezierCurveTo(13, -40, 15, -12, 0, 6); x.fillStyle = kolor; x.fill(); x.restore() }
  x.restore()
}
let faza = ''
petla($('[data-morze]'), (t) => {
  const cykl = t % (WDECH + WYDECH), wdech = cykl < WDECH, p = wdech ? cykl / WDECH : 1 - (cykl - WDECH) / WYDECH, o = p * p * (3 - 2 * p) // 0 pusto, 1 pełne płuca
  if (faza !== (faza = wdech ? 'Wdech' : 'Wydech')) napis.textContent = faza
  napis.style.setProperty('--o', o.toFixed(3))
  const niebo = x.createLinearGradient(0, 0, 0, h * .7); niebo.addColorStop(0, '#ffb27a'); niebo.addColorStop(1, '#ffd9a8'); x.fillStyle = niebo; x.fillRect(0, 0, w, h)
  const r = Math.min(w, h) * (.2 + o * .05), sx = w * (w > 800 ? .7 : .6), sy = h * .4 - o * h * .03
  x.fillStyle = 'rgba(255,244,214,.45)'; x.beginPath(); x.arc(sx, sy, r * 1.35, 0, 7); x.fill(); x.fillStyle = '#fff3d3'; x.beginPath(); x.arc(sx, sy, r, 0, 7); x.fill()
  WARSTWY.forEach((kolor, i) => {
    const y0 = h * (.47 + i * .088) - o * h * (.045 - i * .003), dx = (mysz - .5) * i * 34
    if (i > 1) for (let k = 0; k < 2; k++) { const nr = i * 5 + k, px = ((los(nr) * 1.2 * w + t * (5 + i * 2.4)) % (w + 240)) - 120, y = y0 + fala(px + dx, i, t, o), kat = (fala(px + dx + 20, i, t, o) - fala(px + dx - 20, i, t, o)) / 40; if (i < 5) kwiat(px, y + 6, .34 + i * .17, kat, t) }
    x.beginPath(); x.moveTo(-10, h + 10); for (let px = -10; px <= w + 20; px += 12) x.lineTo(px, y0 + fala(px + dx, i, t, o)); x.lineTo(w + 20, h + 10); x.closePath(); x.fillStyle = kolor; x.fill()
    x.beginPath(); for (let px = -10; px <= w + 20; px += 12) x.lineTo(px, y0 + 13 + i * 3 + fala(px + dx + 30, i, t, o) * .94); x.strokeStyle = 'rgba(255,236,214,.22)'; x.lineWidth = 2; x.stroke()
  })
})
