import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/zielony.js'

const $ = (s) => document.querySelector(s)
$('[data-uslugi]').innerHTML = Object.entries(uslugi).filter(([k]) => !['formowanie', 'ciecie'].includes(k)).map(([, [a, b]]) => `<div><dt>${bezSierot(a)}</dt><dd>${bezSierot(b)}</dd></div>`).join('')
wspolne(firma)

// Kształty w jednostkach: środek podstawy w (0, 0), wysokość ok. 480
const el = (p, x, y, a, b = a, o = 0) => { p.moveTo(x + Math.cos(o) * a, y + Math.sin(o) * a); p.ellipse(x, y, a, b, o, 0, 6.2832) }
const KSZTALTY = {
  krolik: ['Królik', (p) => { el(p, 0, -128, 118, 126); el(p, 0, -300, 84, 78); el(p, -40, -422, 27, 86, -.14); el(p, 42, -422, 27, 86, .14); el(p, -66, -28, 52, 30); el(p, 66, -28, 52, 30); el(p, 122, -92, 34) }],
  spirala: ['Spirala', (p) => { for (let i = 0; i < 6; i++) { const w = 128 - i * 20; el(p, (i % 2 ? 1 : -1) * 6, -46 - i * 82, w, 33 - i * 2.4, -.2) } el(p, 0, -492, 15, 30) }],
  kule: ['Trzy kule', (p) => { el(p, 0, -112, 112); el(p, 0, -300, 80); el(p, 0, -436, 52) }],
}
const los = Math.random, ZIELEN = ['#1f5f38', '#2a7443', '#37894d', '#4a9c55', '#63b05f'], DZIKIE = ['#5e9c3c', '#7db548', '#96c653', '#4d8c3d']
const plotno = $('[data-krzaki]'), ctx = plotno.getContext('2d'), spokoj = matchMedia('(prefers-reduced-motion: reduce)')
let W, H, g, ziemia, krzaki = [], spada = [], tlo, petla = 0, nozyce = null, automat = null

const listek = (c, x, y, r, a, k) => { c.fillStyle = k; c.beginPath(); const s = Math.sin(a), q = Math.cos(a); c.moveTo(x - q * r, y - s * r); c.quadraticCurveTo(x - s * r * .75, y + q * r * .75, x + q * r, y + s * r); c.quadraticCurveTo(x + s * r * .75, y - q * r * .75, x - q * r, y - s * r); c.fill() }
function zasadz() {
  g = Math.min(2, devicePixelRatio || 1); W = plotno.clientWidth; H = plotno.clientHeight; plotno.width = W * g; plotno.height = H * g
  const waski = W < 700; ziemia = H * (waski ? .8 : .9); spada = []
  const lista = waski ? [['krolik', .5]] : [['krolik', .2], ['spirala', .5], ['kule', .8]], skala = Math.min((ziemia - 40) / 600, W / (lista.length * 400))
  tlo = document.createElement('canvas'); tlo.width = plotno.width; tlo.height = plotno.height; const t = tlo.getContext('2d'); t.scale(g, g)
  t.fillStyle = '#7bbf5e'; t.fillRect(0, ziemia - 14, W, H); t.fillStyle = '#6aaf50'; for (let i = 0; i < W / 5; i++) { const x = los() * W; t.fillRect(x, ziemia - 20 - los() * 8, 3, 14) }
  krzaki = lista.map(([k, f]) => {
    const p = new Path2D(); KSZTALTY[k][1](p); const x0 = W * f, y0 = ziemia - 34 * skala, wsr = (x, y) => t.isPointInPath(p, x, y)
    // doniczka, pień i gotowy kształt
    t.save(); t.translate(x0, y0); t.scale(skala, skala); t.fillStyle = '#6b4630'; const pien = k === 'krolik' ? 300 : 440; t.fillRect(-9, -pien, 18, pien); t.fillStyle = '#c9553a'; t.beginPath(); t.moveTo(-74, -14); t.lineTo(74, -14); t.lineTo(58, 58); t.lineTo(-58, 58); t.fill(); t.fillStyle = '#a94329'; t.fillRect(-82, -22, 164, 20); t.fillStyle = '#17492b'; t.fill(p); t.restore()
    t.save(); t.setTransform(1, 0, 0, 1, 0, 0)
    const w = [], d = []
    for (let i = 0; i < 5200; i++) { const x = (los() - .5) * 330, y = -los() * 540; if (wsr(x, y)) { const kraw = [[-15, -15], [0, -20], [15, 15], [0, 18]].map(([a, b]) => (wsr(x + a, y + b) ? 1 : 0)), j = 2 + (kraw[0] ? 0 : 1) + (kraw[1] ? 0 : 1) - (kraw[2] ? 0 : 1) - (kraw[3] ? 0 : 1) + (los() - .5) * 1.7; w.push([x, y, Math.max(0, Math.min(4, Math.round(j)))]) } }
    for (let i = 0; i < 6000 && d.length < 1500; i++) { const x = (los() - .5) * 470, y = 20 - los() * 640; if (wsr(x, y) || y > 0) continue; const r = 18 + los() * los() * 96; let blisko = false; for (let a = 0; a < 6.28 && !blisko; a += .52) blisko = wsr(x + Math.cos(a) * r, y + Math.sin(a) * r); if (blisko) d.push({ x: x0 + x * skala, y: y0 + y * skala, r: (9 + los() * 7) * skala, a: los() * 6.28, k: DZIKIE[Math.floor(los() * 4)], jest: true }) }
    // dzikie liście zakrywają też sam kształt, żeby nie było widać, co jest w środku
    for (const [x, y] of w) if (los() < .3) d.push({ x: x0 + x * skala, y: y0 + y * skala, r: (10 + los() * 7) * skala, a: los() * 6.28, k: DZIKIE[Math.floor(los() * 4)], jest: true })
    t.restore(); w.sort((a, b) => a[2] - b[2]); for (const [x, y, j] of w) listek(t, x0 + x * skala, y0 + y * skala, (8.5 + los() * 4) * skala, los() * 6.28, ZIELEN[j])
    return { nazwa: KSZTALTY[k][0], x0, y0, skala, d, ile: d.length, gotowe: false }
  })
  popros()
}
function utnij(x, y, r) {
  for (const k of krzaki) {
    if (k.gotowe) continue
    for (const l of k.d) if (l.jest && (l.x - x) ** 2 + (l.y - y) ** 2 < r * r) spusc(l, k)
    if (k.ile < k.d.length * .16) { k.gotowe = true; k.d.forEach((l) => l.jest && spusc(l, k)); ogloszenie(k) }
  }
  popros()
}
const spusc = (l, k) => { l.jest = false; k.ile--; if (!spokoj.matches && spada.length < 1400) spada.push({ ...l, vx: (los() - .5) * 3, vy: -1.5 - los() * 2, va: (los() - .5) * .3, dol: ziemia - 8 + los() * (H - ziemia - 4), zycie: 1 }) }
function ogloszenie(k) {
  const wszystko = krzaki.every((q) => q.gotowe)
  $('[data-jak]').textContent = wszystko ? (krzaki.length > 1 ? 'Królik, spirala i trzy kule. Gotowe.' : 'Królik. Gotowe.') : `${k.nazwa}. Został${krzaki.filter((q) => !q.gotowe).length === 1 ? ' jeszcze jeden' : 'y jeszcze dwa'}.`
  if (wszystko) $('[data-sami]').textContent = krzaki.length > 1 ? 'Niech odrosną' : 'Niech odrośnie'
}
function klatka() {
  petla = 0
  if (automat) { automat.t += .017; const k = krzaki.find((q) => !q.gotowe); if (!k) automat = null; else { const y = k.y0 - 560 * k.skala * (1 - (automat.t % 1)), x = k.x0 + Math.sin(automat.t * 40) * 210 * k.skala; nozyce = [x, y, automat.t * 60]; for (let i = -4; i < 5; i++) utnij(k.x0 + i * 52 * k.skala, y, 46 * k.skala); if (automat.t >= 1) automat.t = 0 } if (!automat) nozyce = null }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, plotno.width, plotno.height); ctx.drawImage(tlo, 0, 0); ctx.setTransform(g, 0, 0, g, 0, 0)
  for (const k of krzaki) for (const l of k.d) if (l.jest) listek(ctx, l.x, l.y, l.r, l.a, l.k)
  spada = spada.filter((l) => l.zycie > 0)
  for (const l of spada) { if (l.y < l.dol) { l.vy += .32; l.x += l.vx + Math.sin(l.y / 24) * .8; l.y += l.vy; l.a += l.va } else l.zycie -= .006; ctx.globalAlpha = Math.min(1, l.zycie * 2); listek(ctx, l.x, l.y, l.r, l.a, l.k) } ctx.globalAlpha = 1
  if (nozyce) { const [x, y, f] = nozyce, o = .16 + Math.abs(Math.sin(f)) * .34; ctx.save(); ctx.translate(x, y); ctx.rotate(-.7); for (const s of [1, -1]) { ctx.save(); ctx.scale(1, s); ctx.rotate(o); ctx.fillStyle = '#e9eef0'; ctx.strokeStyle = '#2b3a33'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-6, -5); ctx.quadraticCurveTo(40, -12, 74, 2); ctx.lineTo(-6, 7); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d6402b'; ctx.beginPath(); ctx.roundRect(-88, -7, 84, 13, 6); ctx.fill(); ctx.stroke(); ctx.restore() } ctx.restore() }
  if (spada.length || automat) petla = requestAnimationFrame(klatka)
}
const popros = () => { if (!petla) petla = requestAnimationFrame(klatka) }
let ruch = 0
const pozycja = (e) => { const r = plotno.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
for (const z of ['pointermove', 'pointerdown']) plotno.addEventListener(z, (e) => { if (automat) return; const [x, y] = pozycja(e); nozyce = [x, y, (ruch += .35)]; utnij(x + 26, y - 22, W < 700 ? 40 : 46) })
for (const z of ['pointerleave', 'pointercancel']) plotno.addEventListener(z, () => { if (!automat) { nozyce = null; popros() } })
$('[data-sami]').addEventListener('click', (e) => {
  if (krzaki.every((k) => k.gotowe)) { zasadz(); e.currentTarget.textContent = 'Przytnijcie za mnie'; $('[data-jak]').textContent = 'Przytnij go myszą albo palcem.'; return }
  if (spokoj.matches) { krzaki.forEach((k) => { k.gotowe = true; k.d.forEach((l) => { l.jest = false }) }); ogloszenie(krzaki[0]); popros() } else { automat = { t: 0 }; popros() }
})
let szer = 0; new ResizeObserver(() => { if (plotno.clientWidth !== szer) { szer = plotno.clientWidth; zasadz() } }).observe(plotno)
