import { wspolne } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/meblarnia.js'

const $ = (s) => document.querySelector(s)
$('[data-uslugi]').innerHTML = uslugi.map((u) => `<li>${u}</li>`).join('')
wspolne(firma)

// Pokój za ścianką
const lisc = (x, y, r, a, k) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0C${-r * .34} ${-r * .3} ${-r * .3} ${-r * .8} 0 ${-r} ${r * .3} ${-r * .8} ${r * .34} ${-r * .3} 0 0z" fill="${k}"/>`
const ksiazki = (x, y, n, z) => Array.from({ length: n }, (_, i) => { const h = 62 + ((i * 7 + z) % 5) * 9; return `<rect x="${x + i * 19}" y="${y - h}" width="17" height="${h}" fill="${['#c8432b', '#f3c14b', '#1f5a5c', '#f6efe2', '#27303a', '#e88f6d'][(i + z) % 6]}"/>` }).join('')
const POKOJ = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 1000" width="1800" height="1000">
  <rect width="1800" height="1000" fill="#eab8a2"/><rect y="800" width="1800" height="200" fill="#a8663f"/><path d="M0 850H1800M0 915H1800" stroke="#8e5231" stroke-width="4"/><rect y="784" width="1800" height="18" fill="#f6e4d6"/>
  <rect x="640" y="110" width="430" height="500" fill="#bfe3ee"/><path d="M640 470q110-90 215-20t215-40v200H640z" fill="#7fb283"/><circle cx="955" cy="215" r="46" fill="#ffe28a"/><path d="M640 110h430v500H640zM855 110v500M640 360h430" fill="none" stroke="#fff6ec" stroke-width="22"/>
  <g stroke="#1b1e20" stroke-width="12" fill="none"><path d="M110 800V150H440V800M110 330H440M110 490H440M110 650H440"/></g>${ksiazki(130, 324, 9, 0)}${ksiazki(250, 484, 8, 3)}${ksiazki(130, 644, 12, 2)}<circle cx="180" cy="446" r="38" fill="#1f5a5c"/><rect x="330" y="560" width="70" height="84" rx="8" fill="#f3c14b"/>
  <g><path d="M850 0V240" stroke="#1b1e20" stroke-width="6"/><path d="M760 330Q770 240 850 236 930 240 940 330z" fill="#f3b52e"/><ellipse cx="850" cy="330" rx="90" ry="12" fill="#fff3c4"/></g>
  <path d="M560 640H1160v26H560z" fill="#d79a5b"/><path d="M610 666V880H700M1110 666V880H1020M610 880h90V666M1110 880h-90V666" fill="none" stroke="#1b1e20" stroke-width="16"/><g fill="none" stroke="#1b1e20" stroke-width="11"><path d="M500 560V880M500 735H600V880"/><path d="M1220 560V880M1220 735H1120V880"/></g><path d="M488 540h26v110h-26zM1208 540h26v110h-26zM492 720h116v18H492zM1112 720h116v18h-116z" fill="#c98646"/><path d="M790 640l12-74h70l12 74z" fill="#fff6ec"/>${[-50, -20, 12, 44].map((a, i) => lisc(837, 570, 110, a, i % 2 ? '#2f7a4d' : '#3f9160')).join('')}
  <path d="M1250 800q0-190 90-190h330q90 0 90 190z" fill="#1f6b6b"/><rect x="1230" y="690" width="70" height="140" rx="30" fill="#2a8080"/><rect x="1710" y="690" width="70" height="140" rx="30" fill="#2a8080"/><rect x="1290" y="730" width="430" height="80" rx="22" fill="#2a8080"/><rect x="1330" y="650" width="110" height="100" rx="16" fill="#f3b52e" transform="rotate(-10 1385 700)"/><path d="M1270 830v44M1740 830v44" stroke="#1b1e20" stroke-width="12"/>
  <rect x="1300" y="190" width="200" height="270" fill="#fff6ec"/><circle cx="1400" cy="300" r="62" fill="#c8432b"/><path d="M1320 440q80-110 160 0z" fill="#27303a"/><rect x="1540" y="250" width="150" height="190" fill="#27303a"/><path d="M1565 415l50-110 50 110z" fill="#f3c14b"/>
</svg>`
const pokoj = new Image(); pokoj.src = `data:image/svg+xml,${encodeURIComponent(POKOJ)}`

const scianka = $('[data-scianka]'), plotno = $('[data-szyby]'), ctx = plotno.getContext('2d'), szyby = [...scianka.querySelectorAll('.szyba')]
const RODZAJE = ['czyste', 'ryfel', 'mat'], NAZWA = { czyste: 'przezroczyste', ryfel: 'ryflowane', mat: 'matowe' }
const spokoj = matchMedia('(prefers-reduced-motion: reduce)'), ostre = document.createElement('canvas'), mgla = document.createElement('canvas')
let W, H, g, zapas, pola = [], mysz = 0, x = 0, widac = true, petla = 0

function przygotuj() {
  g = Math.min(2, devicePixelRatio || 1); W = scianka.clientWidth; H = scianka.clientHeight; zapas = Math.max(50, W * .07)
  plotno.width = W * g; plotno.height = H * g; ostre.width = (W + 2 * zapas) * g; ostre.height = H * g
  const s = Math.max(ostre.width / 1800, ostre.height / 1000), o = ostre.getContext('2d'); o.drawImage(pokoj, (ostre.width - 1800 * s) * (W < 800 ? .47 : .5), ostre.height - 1000 * s, 1800 * s, 1000 * s)
  // Matowe szkło: obraz zmniejszony i rozciągnięty z powrotem, działa też tam, gdzie nie ma filtra blur
  const m1 = document.createElement('canvas'); m1.width = Math.max(8, ostre.width / g / 26); m1.height = Math.max(8, ostre.height / g / 26); const c1 = m1.getContext('2d'); c1.imageSmoothingQuality = 'high'; c1.drawImage(ostre, 0, 0, m1.width, m1.height)
  mgla.width = ostre.width / g / 2; mgla.height = ostre.height / g / 2; const c2 = mgla.getContext('2d'); c2.imageSmoothingEnabled = true; c2.imageSmoothingQuality = 'high'; c2.drawImage(m1, 0, 0, mgla.width, mgla.height)
  const r0 = scianka.getBoundingClientRect(); pola = szyby.map((e) => { const r = e.getBoundingClientRect(); return [e, r.left - r0.left - scianka.clientLeft, r.top - r0.top - scianka.clientTop, r.width, r.height] })
}
function rysuj(t) {
  petla = 0
  const cel = spokoj.matches ? 0 : mysz + Math.sin(t / 2600) * .35; x += (cel - x) * .06; const dx = zapas * (1 + Math.max(-1, Math.min(1, x)) * .92)
  ctx.setTransform(g, 0, 0, g, 0, 0)
  for (const [e, px, py, pw, ph] of pola) {
    const rodzaj = e.dataset.szklo
    if (rodzaj === 'czyste') { ctx.drawImage(ostre, (px + dx) * g, py * g, pw * g, ph * g, px, py, pw, ph); ctx.fillStyle = 'rgb(255 255 255 / .1)'; ctx.beginPath(); ctx.moveTo(px + pw * .1, py + ph); ctx.lineTo(px + pw * .5, py); ctx.lineTo(px + pw * .72, py); ctx.lineTo(px + pw * .32, py + ph); ctx.fill() }
    if (rodzaj === 'mat') { ctx.drawImage(mgla, (px + dx) / 2, py / 2, pw / 2, ph / 2, px, py, pw, ph); ctx.fillStyle = `rgb(250 246 240 / ${e.tagName === 'BUTTON' ? .34 : .66})`; ctx.fillRect(px, py, pw, ph) }
    if (rodzaj === 'ryfel') {
      const w = 15, zr = 58
      for (let i = 0; i < pw; i += w) { const sz = Math.min(w, pw - i), s = Math.max(0, Math.min(ostre.width / g - zr, px + i + w / 2 + dx - zr / 2)); ctx.drawImage(ostre, s * g, py * g, zr * g, ph * g, px + i, py, sz, ph); ctx.fillStyle = 'rgb(255 255 255 / .2)'; ctx.fillRect(px + i, py, 2.5, ph); ctx.fillStyle = 'rgb(20 24 26 / .13)'; ctx.fillRect(px + i + sz - 3, py, 3, ph) }
    }
  }
  if (widac && !spokoj.matches) petla = requestAnimationFrame(rysuj)
}
const popros = () => { if (!petla && pola.length) petla = requestAnimationFrame(rysuj) }
const podpisz = (b) => b.setAttribute('aria-label', `Szkło ${NAZWA[b.dataset.szklo]}, zmień`)
szyby.filter((e) => e.tagName === 'BUTTON').forEach((b) => { podpisz(b); b.addEventListener('click', () => { b.dataset.szklo = RODZAJE[(RODZAJE.indexOf(b.dataset.szklo) + 1) % 3]; podpisz(b); popros() }) })
scianka.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mysz = (e.clientX / innerWidth) * 2 - 1 })
pokoj.decode().then(() => { przygotuj(); popros(); new ResizeObserver(() => { przygotuj(); popros() }).observe(scianka); new IntersectionObserver(([e]) => { widac = e.isIntersecting; if (widac) popros() }).observe(scianka) })
