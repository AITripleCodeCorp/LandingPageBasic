import { wspolne, bezSierot, kopiuj } from '../../src/firma.js'
import { firma } from '../../src/firmy/drewalt.js'

const $ = (s) => document.querySelector(s)
const los = (i) => { const x = Math.sin(i * 33.1 + 5) * 43758.5; return x - Math.floor(x) }
// 100 jednostek to metr. Wymiary rysunków w metrach, x i y to środek na planie.
const RZECZY = {
  wiata: ['Wiata', 'wiata', [5.8, 4.97], 1560, 1290, true],
  altana: ['Altana', 'altana', [5.53, 6.32], 420, 1230, true],
  zadaszenie: ['Zadaszenie', 'zadaszenie', [6.67, 4.03], 760, 735, false],
  taras: ['Taras', 'taras', [5.6, 4.12], 760, 760, true],
  meble: ['Meble ogrodowe', 'meble ogrodowe', [5.6, 1.87], 930, 1380, false],
}
const stan = Object.fromEntries(Object.entries(RZECZY).map(([k, r]) => [k, { x: r[3], y: r[4], jest: r[5] }]))

const drzewo = (x, y, r, i) => `<g transform="translate(${x} ${y})"><circle cx="10" cy="14" r="${r}" fill="#1d2b22" opacity=".14"/><path d="${Array.from({ length: 13 }, (_, k) => { const a = (k / 13) * 6.283, b = ((k + 1) / 13) * 6.283, q = r * (.94 + los(i + k) * .1); return `${k ? '' : `M${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`}Q${(Math.cos((a + b) / 2) * q * 1.24).toFixed(1)} ${(Math.sin((a + b) / 2) * q * 1.24).toFixed(1)} ${(Math.cos(b) * r).toFixed(1)} ${(Math.sin(b) * r).toFixed(1)}` }).join('')}z" fill="${i % 2 ? '#7fa866' : '#93b873'}" stroke="#1d2b22" stroke-width="4"/>${Array.from({ length: 7 }, (_, k) => { const a = k * .9 + i; return `<path d="M0 0L${(Math.cos(a) * r * .62).toFixed(1)} ${(Math.sin(a) * r * .62).toFixed(1)}" stroke="#1d2b22" stroke-width="3" opacity=".5"/>` }).join('')}</g>`
$('[data-plan]').innerHTML = `
  <defs><pattern id="kratka" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" stroke="#1d2b22" stroke-width="1.6" opacity=".16"/></pattern><pattern id="dach" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M0 13H26" stroke="#1d2b22" stroke-width="2.6" opacity=".4"/></pattern><pattern id="dach2" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M13 0V26" stroke="#1d2b22" stroke-width="2.6" opacity=".4"/></pattern><filter id="cien" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="16" dy="22" stdDeviation="5" flood-color="#1d2b22" flood-opacity=".38"/></filter></defs>
  <rect x="40" y="40" width="1920" height="1600" fill="#c3d99a"/><path d="M1300 40H1800V1640H1300z" fill="#dcd6c6"/><rect x="40" y="40" width="1920" height="1600" fill="url(#kratka)"/>
  <rect y="1690" width="2000" height="110" fill="#c9c4b6"/><path d="M0 1746H2000" stroke="#f3efe3" stroke-width="8" stroke-dasharray="70 50"/><path d="M1300 1640H1800V1690H1300z" fill="#dcd6c6"/>
  <path d="M1300 1640H40V40H1960V1640H1800" fill="none" stroke="#1d2b22" stroke-width="10"/>
  <g filter="url(#cien)"><rect x="260" y="120" width="1000" height="470" fill="#e9785a"/></g><path d="M260 120L495 355 260 590zM1260 120L1025 355 1260 590z" fill="url(#dach2)"/><path d="M260 120H1260L1025 355H495zM260 590H1260L1025 355H495z" fill="url(#dach)"/><path d="M260 120H1260V590H260zM260 120L495 355H1025L1260 120M260 590L495 355M1260 590L1025 355" fill="none" stroke="#1d2b22" stroke-width="7"/><rect x="600" y="230" width="70" height="70" fill="#f3efe3" stroke="#1d2b22" stroke-width="7"/>
  ${[[140, 700, 74], [150, 1520, 84], [1880, 180, 66], [1190, 1530, 78], [900, 1560, 52], [110, 950, 50]].map(([x, y, r], i) => drzewo(x, y, r, i)).join('')}
  <g data-rzeczy></g>`
const NAD = ['taras', 'meble', 'zadaszenie', 'wiata', 'altana'] // kolejność od dołu
$('[data-rzeczy]').innerHTML = NAD.map((k) => { const [n, , [w, h]] = RZECZY[k]; return `<g class="rzecz" role="button" tabindex="0" aria-label="${n}, przesuń strzałkami" data-k="${k}"><g filter="url(#cien)"><image href="${import.meta.env.BASE_URL}img/drewalt/z-gory-${k}.webp" x="${-w * 50}" y="${-h * 50}" width="${w * 100}" height="${h * 100}"/></g><rect x="${-w * 50 - 14}" y="${-h * 50 - 14}" width="${w * 100 + 28}" height="${h * 100 + 28}" rx="10"/></g>` }).join('')
$('[data-spis]').innerHTML = Object.entries(RZECZY).map(([k, [n]]) => `<button type="button" data-wybor="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${n}</button>`).join('')

let tresc = ''
function odswiez() {
  document.querySelectorAll('[data-k]').forEach((g) => { const s = stan[g.dataset.k]; g.setAttribute('transform', `translate(${s.x} ${s.y})`); g.toggleAttribute('hidden', !s.jest) })
  document.querySelectorAll('[data-wybor]').forEach((b) => b.setAttribute('aria-pressed', stan[b.dataset.wybor].jest))
}
function napisz() {
  const l = Object.keys(RZECZY).filter((k) => stan[k].jest).map((k) => RZECZY[k][1])
  tresc = l.length ? `Dzień dobry! Myślę o czymś takim: ${l.length > 1 ? `${l.slice(0, -1).join(', ')} i ${l.at(-1)}` : l[0]}. Proszę o kontakt.` : 'Dzień dobry! Mam pomysł na coś z drewna. Proszę o kontakt.'
  $('[data-wiadomosc]').innerHTML = bezSierot(tresc)
  $('[data-wyslij]').href = `mailto:${firma.email}?subject=${encodeURIComponent('Zapytanie ze strony')}&body=${encodeURIComponent(`${tresc}\n\nMój telefon:\n`)}`
}
const przesun = (k, x, y) => { const [w, h] = RZECZY[k][2]; stan[k].x = Math.min(1950 - w * 50, Math.max(50 + w * 50, x)); stan[k].y = Math.min(1630 - h * 50, Math.max(50 + h * 50, y)); odswiez() }
$('[data-spis]').addEventListener('click', (e) => { const b = e.target.closest('[data-wybor]'); if (!b) return; const s = stan[b.dataset.wybor]; s.jest = !s.jest; odswiez(); napisz() })
const plan = $('[data-plan]'), punkt = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(plan.getScreenCTM().inverse())
let trzymam = null
plan.addEventListener('pointerdown', (e) => { const g = e.target.closest('[data-k]'); if (!g) return; const p = punkt(e), s = stan[g.dataset.k]; trzymam = [g, p.x - s.x, p.y - s.y]; g.setPointerCapture(e.pointerId); g.classList.add('trzymane') })
plan.addEventListener('pointermove', (e) => { if (!trzymam) return; const p = punkt(e); przesun(trzymam[0].dataset.k, p.x - trzymam[1], p.y - trzymam[2]) })
for (const z of ['pointerup', 'pointercancel']) plan.addEventListener(z, () => { trzymam?.[0].classList.remove('trzymane'); trzymam = null })
plan.addEventListener('keydown', (e) => { const g = e.target.closest('[data-k]'), k = { ArrowLeft: [-50, 0], ArrowRight: [50, 0], ArrowUp: [0, -50], ArrowDown: [0, 50] }[e.key]; if (g && k) { e.preventDefault(); const s = stan[g.dataset.k]; przesun(g.dataset.k, s.x + k[0], s.y + k[1]) } })
$('[data-kopiuj]').addEventListener('click', (e) => kopiuj(e.currentTarget, tresc))
odswiez(); napisz(); wspolne(firma)
