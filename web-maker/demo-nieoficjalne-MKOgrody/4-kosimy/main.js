import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/mk.js'
import { petla, plotno2d, los } from '../../src/ruch.js'

const $ = (s) => document.querySelector(s)
$('[data-uslugi]').innerHTML = Object.entries(uslugi).filter(([k]) => k !== 'koszenie').map(([, [a, b]]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

const c = $('[data-plotno]'), nowe = () => document.createElement('canvas'), spokoj = matchMedia('(prefers-reduced-motion: reduce)').matches
let w = 0, h = 0, pas = 100, wysoka, niska, napis, maska, mm, poKoszeniu, pm, X = 0, Y = 0, kat = 0, rzad = 0, kier = 1, reczny = 0, celX = 0, celY = 0, koniec = false, scinki = []
function zdzbla(g, n, dl, kolory, grub) { g.lineCap = 'round'; for (let i = 0; i < n; i++) { const px = los(i) * w, py = los(i + .37) * (h + 30), d = dl * (.6 + los(i + .71) * .8); g.strokeStyle = kolory[i % kolory.length]; g.lineWidth = grub * (.7 + los(i + .2) * .6); g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + (los(i + .5) - .5) * d * .5, py - d * .6, px + (los(i + .9) - .5) * d * 1.3, py - d); g.stroke() } }
function start() { maska.width = w; maska.height = h; rzad = 0; kier = 1; X = -pas; Y = pas / 2; kat = 0; koniec = false; scinki = []; if (spokoj) { mm.fillRect(0, 0, w, h); koniec = true; X = w * .86; Y = h * .86 } }
const x = plotno2d(c, (a, b) => {
  w = a; h = b; pas = h / (w > 800 ? 7 : 9);[wysoka, niska, napis, maska, poKoszeniu] = Array.from({ length: 5 }, nowe); for (const p of [wysoka, niska, napis, poKoszeniu]) { p.width = w; p.height = h } mm = maska.getContext('2d'); pm = poKoszeniu.getContext('2d')
  let g = wysoka.getContext('2d'); g.fillStyle = '#2a662a'; g.fillRect(0, 0, w, h); zdzbla(g, w * h / 70, 24, ['#1d4f20', '#3d8436', '#2f7330', '#5a9d44', '#24592a'], 2.4)
  for (let i = 0; i < w * h / 15000; i++) { const px = los(i + 5) * w, py = los(i + 9) * h, r = 4 + los(i) * 3; g.fillStyle = i % 3 ? '#fff' : '#ffd84a'; for (let k = 0; k < 7; k++) { g.beginPath(); g.ellipse(px + Math.cos(k * .9) * r, py + Math.sin(k * .9) * r, r * .72, r * .4, k * .9, 0, 7); g.fill() } g.fillStyle = i % 3 ? '#f5b921' : '#e8902a'; g.beginPath(); g.arc(px, py, r * .5, 0, 7); g.fill() }
  g = niska.getContext('2d'); for (let i = 0; i * pas < h; i++) { g.fillStyle = i % 2 ? '#8fd05c' : '#a9e070'; g.fillRect(0, i * pas, w, pas + 1) } zdzbla(g, w * h / 120, 7, ['rgba(60,130,40,.35)', 'rgba(230,255,180,.4)'], 1.3)
  rysujNapis(); start()
})
function rysujNapis() { // litery, których kosiarka nie rusza
  const g = napis.getContext('2d'); g.clearRect(0, 0, w, h); const t = w > 800 ? ['KOSIMY'] : ['KO', 'SI', 'MY']; let f = 100; g.font = `800 ${f}px 'Sofia Sans Condensed'`; const sz = Math.max(...t.map((s) => g.measureText(s).width)); f = Math.min(f * w * .9 / sz, h * (t.length > 1 ? .3 : .84)); g.font = `800 ${f}px 'Sofia Sans Condensed'`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'
  t.forEach((s, i) => { const y = t.length > 1 ? h * .17 + f * .37 + i * f * .8 : h * .5 + f * .345; g.fillText(s, w / 2, y) })
}
document.fonts.load("800 100px 'Sofia Sans Condensed'", 'KOSIMY').then(() => { if (w) rysujNapis() })
function skos(ax, ay, bx, by) { mm.lineWidth = pas * 1.04; mm.lineCap = 'butt'; mm.beginPath(); const d = Math.hypot(bx - ax, by - ay) || 1; mm.moveTo(ax - (bx - ax) / d * 4, ay - (by - ay) / d * 4); mm.lineTo(bx, by); mm.stroke() }
function kosiarka(t) {
  x.save(); x.translate(X, Y); x.rotate(kat); const s = pas / 100; x.scale(s, s); x.fillStyle = 'rgba(10,40,10,.35)'; x.beginPath(); x.roundRect(-62, -40, 124, 100, 18); x.fill()
  x.strokeStyle = '#22262a'; x.lineWidth = 7; x.beginPath(); x.moveTo(-50, -30); x.lineTo(-156, -34); x.moveTo(-50, 30); x.lineTo(-156, 34); x.moveTo(-156, -40); x.lineTo(-156, 40); x.stroke()
  x.fillStyle = '#22262a'; for (const [a, b] of [[-48, -56], [-48, 42], [32, -56], [32, 42]]) { x.beginPath(); x.roundRect(a, b, 30, 14, 4); x.fill() }
  x.fillStyle = '#e4431f'; x.beginPath(); x.roundRect(-58, -46, 116, 92, [18, 34, 34, 18]); x.fill(); x.fillStyle = '#ff6a3d'; x.beginPath(); x.roundRect(-40, -34, 80, 68, 20); x.fill(); x.fillStyle = '#22262a'; x.beginPath(); x.arc(4, 0, 25, 0, 7); x.fill(); x.save(); x.translate(4, 0); x.rotate(t * 14); x.fillStyle = '#8d959b'; x.fillRect(-18, -3, 36, 6); x.fillRect(-3, -18, 6, 36); x.restore(); x.fillStyle = '#fff'; x.fillRect(42, -14, 8, 28); x.restore()
}
const ruch = petla($('[data-laka]'), (t, dt) => {
  if (!w) return
  const ax = X, ay = Y; reczny = Math.max(0, reczny - dt)
  if (dt && reczny) { X += (celX - X) * Math.min(1, dt * 7); Y += (celY - Y) * Math.min(1, dt * 7) } else if (dt && !koniec) { X += kier * dt * w * .62; Y += ((rzad + .5) * pas - Y) * Math.min(1, dt * 9); if ((kier > 0 && X > w + pas) || (kier < 0 && X < -pas)) { kier *= -1; rzad++; Y = (rzad + .5) * pas; if (rzad * pas >= h) { koniec = true; X = -500; Y = -500 } } }
  const d = Math.hypot(X - ax, Y - ay)
  if (dt && d > .3 && d < w * .5) { const k = Math.atan2(Y - ay, X - ax); kat = reczny ? kat + Math.atan2(Math.sin(k - kat), Math.cos(k - kat)) * .25 : kier > 0 ? 0 : Math.PI; skos(ax, ay, X, Y); for (let i = 0; i < 3; i++) scinki.push({ x: X, y: Y, vx: -Math.sin(kat) * (130 + Math.random() * 160) + (Math.random() - .5) * 90, vy: Math.cos(kat) * (130 + Math.random() * 160) + (Math.random() - .5) * 90, z: .5 + Math.random() * .4, k: Math.random() * 6 }) }
  // Skoszona trawa widoczna tam, gdzie była kosiarka, ale nie pod literami
  pm.globalCompositeOperation = 'source-over'; pm.clearRect(0, 0, w, h); pm.drawImage(maska, 0, 0); pm.globalCompositeOperation = 'source-in'; pm.drawImage(niska, 0, 0)
  pm.globalCompositeOperation = 'source-atop'; pm.save(); pm.globalAlpha = .35; pm.translate(0, 0); pm.filter = 'none'; for (let i = 1; i < 5; i++) pm.drawImage(napis, i * 3, i * 4); pm.restore(); pm.globalCompositeOperation = 'destination-out'; pm.drawImage(napis, 0, 0)
  x.drawImage(wysoka, 0, 0, w, h); x.drawImage(poKoszeniu, 0, 0, w, h)
  scinki = scinki.filter((s) => (s.z -= dt) > 0).slice(-160); x.strokeStyle = '#4f9a3a'; x.lineWidth = 2.6; for (const s of scinki) { s.x += s.vx * dt; s.y += s.vy * dt; s.k += dt * 9; x.beginPath(); x.moveTo(s.x - Math.cos(s.k) * 6, s.y - Math.sin(s.k) * 6); x.lineTo(s.x + Math.cos(s.k) * 6, s.y + Math.sin(s.k) * 6); x.stroke() }
  kosiarka(t)
})
$('[data-laka]').addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); celX = e.clientX - r.left; celY = e.clientY - r.top; if (X < -200) { X = celX; Y = celY } reczny = 1.2 })
$('[data-odnowa]').addEventListener('click', () => { start(); ruch.raz() })
