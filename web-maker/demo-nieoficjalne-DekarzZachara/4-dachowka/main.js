import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/zachara.js'
import { petla, plotno2d, los, miedzy } from '../../src/ruch.js'

const $ = (s) => document.querySelector(s)
$('[data-uslugi]').innerHTML = Object.values(uslugi).map(([a, b]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

const c = $('[data-plotno]'); let w = 0, h = 0, sz = 80, rz = 60, kol = 0, rzedy = 0, wzor = [], podklad, krople = [], od = 0, teraz = 0, spokoj = matchMedia('(prefers-reduced-motion: reduce)').matches, mx = -999, my = -999, sila = 0
const x = plotno2d(c, (a, b) => {
  w = a; h = b; sz = w > 800 ? 86 : 62; rz = sz * .74; kol = Math.ceil(w / sz) + 2; rzedy = Math.ceil(h / rz) + 1
  const g2 = Math.min(2, devicePixelRatio || 1)
  wzor = Array.from({ length: 7 }, (_, k) => { const p = Object.assign(document.createElement('canvas'), { width: (sz + 16) * g2, height: (rz * 1.7 + 24) * g2 }), g = p.getContext('2d'); g.scale(g2, g2); g.translate(8, 4)
    const H = rz * 1.62, s = sz - 3, d = new Path2D(`M0 0H${s}V${H - s * .42}Q${s} ${H} ${s / 2} ${H}Q0 ${H} 0 ${H - s * .42}Z`); g.save(); g.shadowColor = 'rgba(30,8,0,.6)'; g.shadowBlur = 9 * g2; g.shadowOffsetY = 6 * g2; g.fillStyle = `hsl(${13 + los(k) * 6} ${62 + los(k + 9) * 10}% ${35 + los(k + 5) * 9}%)`; g.fill(d); g.restore(); g.save(); g.clip(d)
    const l = g.createLinearGradient(0, H * .35, 0, H); l.addColorStop(0, 'rgba(30,6,0,.42)'); l.addColorStop(.45, 'rgba(255,190,140,0)'); l.addColorStop(1, 'rgba(255,190,140,.24)'); g.fillStyle = l; g.fillRect(0, 0, s, H); g.strokeStyle = 'rgba(60,16,4,.16)'; g.lineWidth = 2; for (const f of [.25, .5, .75]) { g.beginPath(); g.moveTo(s * f, 0); g.lineTo(s * f, H); g.stroke() }
    for (let i = 0; i < 60; i++) { g.fillStyle = i % 2 ? 'rgba(255,210,170,.13)' : 'rgba(40,8,0,.14)'; g.fillRect(los(i + k * 70) * s, los(i + 33 + k * 70) * H, 1.6, 1.6) } g.restore(); g.strokeStyle = 'rgba(255,205,165,.42)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(1.5, H - s * .4); g.quadraticCurveTo(1.5, H - 1.5, s / 2, H - 1.5); g.quadraticCurveTo(s - 1.5, H - 1.5, s - 1.5, H - s * .4); g.stroke(); return p })
  podklad = Object.assign(document.createElement('canvas'), { width: w, height: h }); const g = podklad.getContext('2d'); g.fillStyle = '#39434d'; g.fillRect(0, 0, w, h)
  for (let i = 0; i * 190 < w + 190; i++) { g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(i * 190 + 36, 0, 26, h); g.fillStyle = '#a97a49'; g.fillRect(i * 190 + 30, 0, 26, h) }
  for (let r = 0; r <= rzedy; r++) { const y = h - r * rz - rz * .5; g.fillStyle = 'rgba(0,0,0,.36)'; g.fillRect(0, y + 6, w, 18); g.fillStyle = '#d3a26a'; g.fillRect(0, y, w, 18); g.fillStyle = 'rgba(110,64,24,.35)'; for (let i = 0; i < w / 60; i++) g.fillRect(los(i + r * 40) * w, y + 3 + los(i + r * 9) * 11, 40 + los(i) * 70, 1.4) }
  krople = Array.from({ length: Math.round(w / 9) }, (_, i) => ({ x: los(i) * w, y: los(i + .5) * h, v: 260 + los(i + .2) * 420, d: 14 + los(i + .8) * 34 }))
})
const RZAD = .42 // co tyle sekund zaczyna się kolejny rząd
petla($('[data-dach]'), (t, dt) => {
  if (!podklad) return
  if (spokoj) od = -99; const s = t - od; x.drawImage(podklad, 0, 0, w, h); sila += ((mx > -900 ? 1 : 0) - sila) * Math.min(1, dt * 6)
  for (let r = -1; r < rzedy; r++) for (let k = 0; k < kol; k++) { // od okapu w górę: wyższy rząd zachodzi na niższy
    const st = Math.max(0, r) * RZAD + (r % 2 ? kol - k : k) / kol * .75 - .9, f = miedzy(st, st + .42, s); if (f <= 0) continue
    const e = 1 - (1 - f) ** 3, i = (r + 1) * 97 + k, X = k * sz - (r % 2 ? sz / 2 : 0) - sz * .5, Y = h - (r + 1) * rz - rz * .42
    const d = Math.hypot(X + sz / 2 - mx, Y + rz - my), fala = sila * Math.max(0, 1 - d / 230) ** 2 * (.6 + .4 * Math.sin(t * 5 - d * .03)), sk = 1 + (1 - e) * .55 + fala * .16
    x.save(); x.globalAlpha = Math.min(1, f * 3); x.translate(X + sz / 2, Y + rz * .8 - (1 - e) * 130 - fala * 16); x.rotate((los(i) - .5) * (1 - e) * 1.3 + (los(i + 5) - .5) * .018 + fala * (los(i + 2) - .5) * .16); x.scale(sk, sk); x.drawImage(wzor[Math.floor(los(i + 7) * 7)], -sz / 2 - 8, -rz * .8 - 4, sz + 16, rz * 1.7 + 24); x.restore()
  }
  const deszcz = spokoj ? 0 : miedzy(rzedy * RZAD + .3, rzedy * RZAD + 2.8, s); if (!deszcz) { teraz = t; return }
  x.fillStyle = `rgba(16,24,40,${.2 * deszcz})`; x.fillRect(0, 0, w, h); x.lineCap = 'round'
  krople.forEach((p, i) => { if (i / krople.length > deszcz) return; p.y += p.v * dt; if (p.y > h + 40) { p.y = -40; p.x = Math.random() * w }
    const g = x.createLinearGradient(0, p.y - p.d, 0, p.y); g.addColorStop(0, 'rgba(225,240,255,0)'); g.addColorStop(1, 'rgba(225,240,255,.75)'); x.strokeStyle = g; x.lineWidth = i % 3 ? 1.8 : 3; x.beginPath(); x.moveTo(p.x, p.y - p.d); x.lineTo(p.x + Math.sin(p.y * .05) * 1.5, p.y); x.stroke()
    if (i % 4 === 0) { const q = (t * 1.6 + los(i) * 3) % 1, a = Math.floor(t * 1.6 + los(i) * 3), sx = los(i + a * 13) * w, sy = los(i + a * 7 + 3) * h; x.strokeStyle = `rgba(235,245,255,${.6 * (1 - q)})`; x.lineWidth = 1.5; x.beginPath(); x.ellipse(sx, sy, q * 15, q * 8, 0, 0, 7); x.stroke() } })
  teraz = t
})
const sekcja = $('[data-dach]'); sekcja.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top }); sekcja.addEventListener('pointerleave', () => { mx = -999 })
$('[data-odnowa]').addEventListener('click', () => { spokoj = false; od = teraz })
