import { wspolne } from '../../src/firma.js'
import { firma } from '../../src/firmy/meblarnia.js'
wspolne(firma)

// Jedna łamana przechodzi przez wszystkie meble. Drewno to [x, y, szerokość, wysokość].
const schodki = (x, y, dx, dy, n) => Array.from({ length: n }, (_, i) => [[x + dx * i, y + dy * (i + 1)], [x + dx * (i + 1), y + dy * (i + 1)]]).flat()
const tralki = (x, y, dx, h, n) => Array.from({ length: n }, (_, i) => [[x + dx * 2 * i, y], [x + dx * 2 * i, y - h], [x + dx * (2 * i + 1), y - h], [x + dx * (2 * i + 1), y]]).flat()
const SZEROKO = {
  w: 1440, h: 5640, gr: 17, r: 13, strefy: [[760, 1560], [2650, 3560], [3560, 4520], [3968, 5240]],
  punkty: [[1380, -20], [1380, 760], [1290, 760], [1290, 400], [730, 400], [730, 760], [60, 760], [60, 1560], [250, 1560], [250, 1010], [292, 1010], [292, 1290], [580, 1290], [580, 1560], [1360, 1560], [1360, 1850], [760, 1850], [760, 2050], [1290, 2050], [1290, 2250], [760, 2250], [760, 2450], [1290, 2450], [1290, 2650], [60, 2650], [60, 3560], [150, 3560], [150, 2920], [650, 2920], [650, 3560], [400, 3560], [400, 2920], [400, 3130], [150, 3130], [650, 3130], [650, 3345], [150, 3345], [650, 3345], [650, 3560], [720, 3560], [720, 4520], [760, 4520], ...schodki(760, 4520, 95, -92, 6), [1390, 3968], [1390, 5240], ...tralki(1310, 5240, -50, 270, 12), [60, 5240], [60, 5560], [1470, 5560]],
  drewno: [[690, 364, 640, 30], [270, 1262, 340, 24], [225, 1020, 22, 170], ...[1850, 2050, 2250, 2450].map((y) => [780, y - 32, 490, 22]), ...Array.from({ length: 6 }, (_, i) => [762 + i * 95, 4520 - 92 * (i + 1) - 30, 100, 20]), [130, 4930, 1210, 24]],
}
const WASKO = {
  w: 390, h: 3330, gr: 8, r: 6, strefy: [[640, 1130], [1750, 2330], [2820, 3230]],
  punkty: [[410, 640], [350, 640], [350, 450], [44, 450], [44, 640], [14, 640], [14, 1130], [105, 1130], [105, 890], [124, 890], [124, 1010], [262, 1010], [262, 1130], [376, 1130], [376, 1390], [60, 1390], [60, 1480], [330, 1480], [330, 1570], [60, 1570], [60, 1660], [330, 1660], [330, 1750], [14, 1750], [14, 2330], [50, 2330], [50, 1990], [340, 1990], [340, 2330], [195, 2330], [195, 1990], [195, 2100], [50, 2100], [340, 2100], [340, 2215], [50, 2215], [340, 2215], [340, 2330], [376, 2330], [376, 2590], [338, 2590], ...schodki(338, 2590, -54, 46, 5).map(([x, y]) => [x, y]), [14, 2820], [14, 3230], ...tralki(40, 3230, 24, 140, 7), [376, 3230], [376, 3300], [-20, 3300]],
  drewno: [[26, 433, 342, 14], [114, 996, 164, 11], [94, 896, 10, 74], ...[1390, 1480, 1570, 1660].map((y) => [70, y - 15, 250, 10]), ...Array.from({ length: 5 }, (_, i) => [338 - 54 * (i + 1), 2590 + 46 * (i + 1) - 15, 56, 10]), [28, 3072, 334, 12]],
}
const sekcja = document.querySelector('[data-linia]'), svg = document.querySelector('[data-rysunek]'), waski = matchMedia('(max-width: 800px)'), spokoj = matchMedia('(prefers-reduced-motion: reduce)')
const zaokraglij = (p, r) => p.map(([x, y], i) => {
  if (!i || i === p.length - 1) return `${i ? 'L' : 'M'}${x} ${y}`
  const od = (q) => { const dx = q[0] - x, dy = q[1] - y, l = Math.hypot(dx, dy) || 1, k = Math.min(r, l / 2); return [x + (dx / l) * k, y + (dy / l) * k] }, [a, b] = [od(p[i - 1]), od(p[i + 1])]
  return `L${a[0]} ${a[1]}Q${x} ${y} ${b[0]} ${b[1]}`
}).join('')

let S, sciezka, koniec, dl, prog, deski, L = 0, petla = 0
function zbuduj() {
  S = waski.matches ? WASKO : SZEROKO; svg.setAttribute('viewBox', `0 0 ${S.w} ${S.h}`); sekcja.style.aspectRatio = `${S.w} / ${S.h}`
  svg.innerHTML = `<path d="${zaokraglij(S.punkty, S.r)}" fill="none" stroke="#c2391b" stroke-width="${S.gr}" stroke-linejoin="round"/>${S.drewno.map(([x, y, w, h]) => `<g class="deska"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#d39a5a"/><path d="${w > h ? `M${x + 6} ${y + h * .35}h${w * .55}M${x + w * .3} ${y + h * .68}h${w * .62}` : `M${x + w * .4} ${y + 8}v${h * .7}`}" stroke="#a86f35" stroke-width="${S.gr / 8}" fill="none"/></g>`).join('')}<rect class="koniec" x="${-S.gr * .8}" y="${-S.gr * .8}" width="${S.gr * 1.6}" height="${S.gr * 1.6}" fill="#17130f"/>`
  sciezka = svg.querySelector('path'); koniec = svg.querySelector('.koniec'); dl = sciezka.getTotalLength(); sciezka.style.strokeDasharray = dl
  // próbki: jak nisko sięga linia po każdym odcinku. Deska pojawia się, gdy linia minie jej środek
  // W strefach linia schodzi do podłogi i dopiero stamtąd rysuje mebel w górę, więc trzeba ją puścić wcześniej
  const wczesniej = (y) => { const s = S.strefy.find(([a, b]) => y > a && y <= b + 1); return s ? s[0] + (y - s[0]) * .4 : y }
  const N = 900; let max = -1e9; prog = []; const pkt = []
  for (let i = 0; i <= N; i++) { const p = sciezka.getPointAtLength((dl * i) / N); max = Math.max(max, wczesniej(p.y)); prog.push(max); pkt.push(p) }
  deski = [...svg.querySelectorAll('.deska')].map((el, k) => { const [x, y, w, h] = S.drewno[k]; let i = 0; pkt.forEach((p, j) => { if (p.x > x - S.gr * 3 && p.x < x + w + S.gr * 3 && p.y > y - S.gr * 3 && p.y < y + h + S.gr * 3) i = j }); return [el, (dl * i) / N] })
  if (spokoj.matches) L = dl
  popros()
}
function cel() { const r = svg.getBoundingClientRect(), y = ((innerHeight * .86 - r.top) / r.height) * S.h; let i = prog.findIndex((v) => v > y); if (i < 0) i = prog.length - 1; return (dl * i) / (prog.length - 1) }
function klatka() {
  petla = 0
  const c = spokoj.matches ? dl : Math.max(L, cel()), k = (c - L) * .07
  L = Math.min(c, L + Math.max(k, S.gr * .9))
  sciezka.style.strokeDashoffset = dl - L; const p = sciezka.getPointAtLength(L); koniec.setAttribute('transform', `translate(${p.x} ${p.y})`)
  deski.forEach(([el, d]) => el.classList.toggle('jest', L >= d))
  if (L < c) petla = requestAnimationFrame(klatka)
}
const popros = () => { if (!petla) petla = requestAnimationFrame(klatka) }
addEventListener('scroll', popros, { passive: true }); waski.addEventListener('change', () => { L = 0; zbuduj() }); zbuduj()
