import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/greentar.js'
import { petla, plotno2d, los } from '../../src/ruch.js'

const $ = (s) => document.querySelector(s)
$('[data-uslugi]').innerHTML = Object.entries(uslugi).filter(([k]) => k !== 'nawadnianie').map(([, [a, b]]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

const POLE = 14, SUCHA = [128, 116, 52], MOKRA = [34, 122, 54], c = $('[data-plotno]') // jedna komórka wilgoci to 14 px
let w = 0, h = 0, kol = 0, rz = 0, woda = new Float32Array(0), obraz, zrodla = [], trawa
const maly = document.createElement('canvas'), mx = maly.getContext('2d')
const zraszacz = (x, y, kat = Math.random() * 6) => ({ x, y, kat, r: Math.min(260, Math.max(150, w * .17)), od: 0 })
const x = plotno2d(c, (a, b) => {
  w = a; h = b; kol = Math.ceil(w / POLE) + 1; rz = Math.ceil(h / POLE) + 1
  woda = new Float32Array(kol * rz); maly.width = kol; maly.height = rz; obraz = mx.createImageData(kol, rz)
  zrodla = w > 800 ? [zraszacz(w * .66, h * .34, 0), zraszacz(w * .88, h * .74, 2)] : [zraszacz(w * .7, h * .62, 0)]
  // Źdźbła rysujemy raz, na osobnym płótnie
  trawa = document.createElement('canvas'); trawa.width = w; trawa.height = h; const g = trawa.getContext('2d'); g.lineWidth = 1.4
  for (let i = 0; i < w * h / 55; i++) { const px = los(i) * w, py = los(i + .37) * h, d = 5 + los(i + .71) * 8, k = -1.57 + (los(i + .13) - .5) * 1.5; g.strokeStyle = i % 2 ? 'rgba(255,255,190,.17)' : 'rgba(0,30,10,.2)'; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(k) * d, py + Math.sin(k) * d); g.stroke() }
})
function podlej(px, py, ile) { const i = Math.round(px / POLE), j = Math.round(py / POLE); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const n = i + a, m = j + b; if (n >= 0 && m >= 0 && n < kol && m < rz) woda[m * kol + n] = Math.min(1, woda[m * kol + n] + ile * (a || b ? .5 : 1)) } }
function drzewo(px, py, r, nr) {
  x.fillStyle = 'rgba(10,30,12,.32)'; x.beginPath(); x.ellipse(px + r * .22, py + r * .28, r * 1.02, r * .98, 0, 0, 7); x.fill()
  for (const [s, kolor] of [[1, '#1d5a2c'], [.78, '#2c7539'], [.52, '#439449'], [.26, '#67b35a']]) { x.fillStyle = kolor; x.beginPath(); for (let i = 0; i <= 40; i++) { const a = (i / 40) * 6.2832, q = r * s * (1 + Math.sin(a * 9 + nr + s * 9) * .06 + Math.sin(a * 5 + nr * 2) * .05); x.lineTo(px - r * (1 - s) * .16 + Math.cos(a) * q, py - r * (1 - s) * .2 + Math.sin(a) * q) } x.fill() }
}
function klatka(t, dt) {
  if (!obraz) return
  for (const z of zrodla) { z.kat += dt * 1.15; z.od += dt; const zasieg = Math.min(1, z.od / 1.2) * z.r; for (let i = 0; i < 26; i++) { const q = Math.sqrt(Math.random()) * zasieg, a = z.kat + (i % 2) * Math.PI - q * .0042 + (Math.random() - .5) * .3; podlej(z.x + Math.cos(a) * q, z.y + Math.sin(a) * q, dt * 2.6) } }
  for (let i = 0; i < woda.length; i++) { const v = woda[i] = Math.max(0, woda[i] - dt * .011), s = v * v * (3 - 2 * v), n = i * 4; for (let k = 0; k < 3; k++) obraz.data[n + k] = SUCHA[k] + (MOKRA[k] - SUCHA[k]) * s; obraz.data[n + 3] = 255 }
  mx.putImageData(obraz, 0, 0); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(maly, -POLE / 2, -POLE / 2, kol * POLE, rz * POLE); x.drawImage(trawa, 0, 0, w, h)
  const plyty = Math.ceil(h / 78) + 1; for (let i = 0; i < plyty; i++) { const y = i * 78 - 10, px = w * (w > 800 ? .47 : .88) + Math.sin(i * .7) * w * .028; x.save(); x.translate(px, y); x.rotate((los(i) - .5) * .3); x.fillStyle = 'rgba(0,20,8,.3)'; x.beginPath(); x.roundRect(-36, -21, 78, 52, 14); x.fill(); x.fillStyle = i % 2 ? '#d9d6cb' : '#cbc8bd'; x.beginPath(); x.roundRect(-39, -26, 78, 52, 14); x.fill(); x.restore() }
  x.lineCap = 'round'
  for (const z of zrodla) {
    const zasieg = Math.min(1, z.od / 1.2) * z.r
    for (let r = 0; r < 2; r++) for (let s = -2; s <= 2; s++) for (let i = 1; i < 17; i++) { const f = (i + ((t * 5 + s * .37) % 1)) / 17, q = f * zasieg, a = z.kat + r * Math.PI - q * .0042 + s * .035 * (1 + f * 2), d = 4 + f * 5; x.strokeStyle = `rgba(235,250,255,${.85 - f * .6})`; x.lineWidth = 1.5 + f * 1.8; x.beginPath(); x.moveTo(z.x + Math.cos(a) * q, z.y + Math.sin(a) * q); x.lineTo(z.x + Math.cos(a) * (q + d), z.y + Math.sin(a) * (q + d)); x.stroke() }
    x.save(); x.translate(z.x, z.y); x.fillStyle = 'rgba(0,20,8,.35)'; x.beginPath(); x.arc(3, 4, 14, 0, 7); x.fill(); x.fillStyle = '#17231b'; x.beginPath(); x.arc(0, 0, 14, 0, 7); x.fill(); x.rotate(z.kat); x.fillStyle = '#ffcf33'; x.fillRect(-19, -4, 38, 8); x.restore()
  }
  const k = Math.min(w, 1500) * .001; drzewo(w * 1.0, h * .04, 190 * k + 30, 1); if (w > 800) { drzewo(w * .5 + 40, h * 1.02, 120 * k + 20, 4); drzewo(w * .02, h * 1.03, 170 * k, 7) }
}
const ruch = petla($('[data-trawnik]'), klatka)
if (ruch.stoi) { woda.fill(.85); zrodla.forEach((z) => { z.od = 9 }); ruch.raz() }
c.addEventListener('click', (e) => { const r = c.getBoundingClientRect(); zrodla.push(zraszacz(e.clientX - r.left, e.clientY - r.top)); if (zrodla.length > 7) zrodla.splice(1, 1); if (ruch.stoi) ruch.raz() })
