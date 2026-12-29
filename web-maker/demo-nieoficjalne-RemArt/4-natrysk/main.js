import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/remart.js'
import { petla, plotno2d, los } from '../../src/ruch.js'

const $ = (s) => document.querySelector(s), FARBY = [['Kobalt', '#2346c4'], ['Malina', '#b61f55'], ['Butelkowa zieleń', '#0f6650'], ['Cegła', '#b8431c'], ['Śliwka', '#5c2a80']]
$('[data-farby]').innerHTML = FARBY.map(([n, k], i) => `<button type="button" data-f="${i}" aria-label="${n}" title="${n}" style="--k: ${k}"></button>`).join('')
$('[data-uslugi]').innerHTML = Object.entries(uslugi).filter(([k]) => k !== 'natrysk').map(([, [a, b]]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

const c = $('[data-plotno]'), sciana = document.createElement('canvas'), s = sciana.getContext('2d'), spokoj = matchMedia('(prefers-reduced-motion: reduce)').matches
let w = 0, h = 0, farba = 0, px = 0, py = 0, rzad = 0, kier = 1, reczny = 0, celX = 0, celY = 0, rozpylenie
const PASY = () => (w > 800 ? 5 : 7)
const x = plotno2d(c, (a, b) => {
  w = a; h = b; sciana.width = w; sciana.height = h; s.fillStyle = '#77797b'; s.fillRect(0, 0, w, h)
  for (let i = 0; i < w * h / 900; i++) { const r = 2 + los(i) ** 4 * 60; s.fillStyle = i % 2 ? 'rgba(255,255,255,.022)' : 'rgba(0,0,0,.03)'; s.beginPath(); s.ellipse(los(i + .3) * w, los(i + .6) * h, r * 1.6, r, los(i) * 3, 0, 7); s.fill() }
  // spoiny płyt i zaszpachlowane wkręty
  s.fillStyle = 'rgba(226,226,222,.3)'; for (let k = 1; k * 420 < w + 420; k++) { s.fillRect(k * 420 - 27, 0, 54, h); for (let y = 30; y < h; y += 88) for (const o of [-90, 90]) { s.beginPath(); s.arc(k * 420 + o, y, 11, 0, 7); s.fill() } }
  rzad = 0; kier = 1; px = -80; py = h / PASY() / 2; if (spokoj) { s.fillStyle = FARBY[0][1]; s.fillRect(0, 0, w * .72, h) }
})
function smuga(ax, ay, bx, by) { // kilka miękkich owali po drodze
  const r = h / PASY() * .82, d = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.ceil(d / 9)), k = FARBY[farba][1]
  for (let i = 1; i <= n; i++) { const X = ax + (bx - ax) * i / n, Y = ay + (by - ay) * i / n; s.save(); s.translate(X, Y); s.scale(.42, 1); const g = s.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, k + '66'); g.addColorStop(.55, k + '44'); g.addColorStop(1, k + '00'); s.fillStyle = g; s.fillRect(-r, -r, 2 * r, 2 * r); s.restore() }
  s.fillStyle = k; for (let i = 0; i < d * .5; i++) { const a = (Math.random() - .5) * 2, q = Math.random(); s.globalAlpha = .5; s.beginPath(); s.arc(ax + (bx - ax) * q + (Math.random() - .5) * r * 1.1, ay + a * r * 1.12, .5 + Math.random() * 1.7, 0, 7); s.fill() } s.globalAlpha = 1
}
function pistolet(X, Y, t) {
  const r = h / PASY() * .8; x.save(); x.translate(X, Y)
  const g = x.createLinearGradient(0, 0, 150, 0); g.addColorStop(0, FARBY[farba][1] + 'cc'); g.addColorStop(1, FARBY[farba][1] + '00')
  x.fillStyle = g; x.beginPath(); x.moveTo(150, 0); x.lineTo(-14, -r * .62); x.quadraticCurveTo(-34, 0, -14, r * .62); x.fill()
  x.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 26; i++) { const f = (los(i) + t * 2.6) % 1, a = (los(i + 50) - .5) * 1.2; x.beginPath(); x.arc(150 - f * 160, a * r * f, 1.4 + f, 0, 7); x.fill() }
  x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.roundRect(160, 14, 150, 40, 12); x.fill()
  x.fillStyle = '#ffcf33'; x.beginPath(); x.roundRect(146, -11, 26, 22, 4); x.fill(); x.fillStyle = '#17191c'; x.beginPath(); x.roundRect(168, -21, 128, 42, 10); x.fill(); x.beginPath(); x.moveTo(236, 14); x.lineTo(286, 14); x.lineTo(306, 124); x.lineTo(262, 130); x.fill()
  x.strokeStyle = '#17191c'; x.lineWidth = 7; x.beginPath(); x.arc(226, 42, 26, -.5, 2.9); x.stroke(); x.lineWidth = 12; x.strokeStyle = '#2b2f34'; x.beginPath(); x.moveTo(284, 126); x.bezierCurveTo(310, 260, 420, 220, w - X + 60, 380); x.stroke(); x.restore()
}
const ruch = petla($('[data-natrysk]'), (t, dt) => {
  if (!w) return
  let nx, ny; reczny = Math.max(0, reczny - dt)
  if (reczny) { nx = px + (celX - px) * Math.min(1, dt * 14); ny = py + (celY - py) * Math.min(1, dt * 14) } else {
    const cy = (rzad + .5) * h / PASY(); ny = py + (cy - py) * Math.min(1, dt * 7); nx = px + kier * dt * Math.max(620, w * .82)
    if ((kier > 0 && nx > w + 90) || (kier < 0 && nx < -90)) { kier *= -1; rzad++; if (rzad >= PASY()) { rzad = 0; farba = (farba + 1) % FARBY.length; zaznacz() } }
  }
  if (dt) smuga(px, py, nx, ny); px = nx; py = ny; x.drawImage(sciana, 0, 0, w, h); if (!spokoj || dt) pistolet(px, py, t)
})
const zaznacz = () => document.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.f === farba))
$('[data-natrysk]').addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); celX = e.clientX - r.left; celY = e.clientY - r.top; reczny = 1.6; if (ruch.stoi) { smuga(px, py, celX, celY); px = celX; py = celY; ruch.raz() } })
$('[data-farby]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { farba = +b.dataset.f; rzad = 0; zaznacz() } })
zaznacz()
