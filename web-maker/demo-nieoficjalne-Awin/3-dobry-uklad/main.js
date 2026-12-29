import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/awin.js'

const $ = (s) => document.querySelector(s)
$('[data-uslugi]').innerHTML = Object.values(uslugi).map(([a, b]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

// Pokój 4,2 × 3,4 m, 200 jednostek to metr. Szafki: [x, y, szerokość, głębokość], L lodówka, Z zlew, P płyta: środek i obrót
const X = 30, Y = 40, UKLADY = {
  rzad: { nazwa: 'W jednym rzędzie', szafki: [[0, 0, 840, 120]], L: [65, 60, 0], Z: [345, 60, 0], P: [645, 60, 0] },
  l: { nazwa: 'W kształcie L', szafki: [[0, 0, 620, 120], [0, 120, 120, 440]], L: [555, 60, 0], Z: [290, 60, 0], P: [60, 330, -90] },
  u: { nazwa: 'W kształcie U', szafki: [[0, 0, 620, 120], [0, 120, 120, 420], [500, 120, 120, 420]], L: [560, 470, 90], Z: [310, 60, 0], P: [60, 300, -90] },
  wyspa: { nazwa: 'Z wyspą', szafki: [[0, 0, 840, 120], [230, 330, 380, 190]], L: [775, 60, 0], Z: [330, 60, 0], P: [420, 425, 0] },
}
const RZECZY = {
  L: `<rect x="-60" y="-56" width="120" height="112" rx="4" fill="#fff" stroke="#16181a" stroke-width="5"/><path d="M-60 38h120" stroke="#16181a" stroke-width="5"/>`,
  Z: `<rect x="-58" y="-38" width="116" height="78" rx="10" fill="#fff" stroke="#16181a" stroke-width="5"/><circle r="8" cy="2" fill="#16181a"/><path d="M0-50v26" stroke="#16181a" stroke-width="9" stroke-linecap="round"/>`,
  P: `<rect x="-58" y="-46" width="116" height="92" rx="6" fill="#16181a"/>${[[-28, -20, 14], [28, -20, 18], [-28, 22, 18], [28, 22, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="4"/>`).join('')}`,
}
const NAZWY = { L: 'Lodówka', Z: 'Zlew', P: 'Płyta' }
const plan = $('[data-plan]')
plan.innerHTML = `<rect x="${X - 15}" y="${Y - 15}" width="870" height="710" fill="#fff6d8" stroke="#16181a" stroke-width="18"/><rect x="560" y="${Y + 684}" width="190" height="24" fill="#ffd23c"/><path d="M560 ${Y + 695}v-190a190 190 0 0 1 190 190" fill="none" stroke="#16181a" stroke-width="4" stroke-dasharray="9 9"/>
  <g transform="translate(${X} ${Y})"><g data-szafki></g><path data-trojkat fill="#f04e23" fill-opacity=".16" stroke="#f04e23" stroke-width="7" stroke-linejoin="round"/>${Object.keys(RZECZY).map((k) => `<g data-rzecz="${k}">${RZECZY[k]}</g>`).join('')}<g data-opisy></g></g>`
$('[data-uklady]').innerHTML = Object.entries(UKLADY).map(([k, u]) => `<button type="button" data-u="${k}"><svg viewBox="-20 -20 880 640" aria-hidden="true">${u.szafki.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</svg>${u.nazwa}</button>`).join('')

let teraz = { L: [65, 60, 0], Z: [345, 60, 0], P: [645, 60, 0] }, id
const PARY = [['L', 'Z'], ['Z', 'P'], ['P', 'L']], metry = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) / 200
function rysuj() {
  for (const k in teraz) plan.querySelector(`[data-rzecz=${k}]`).setAttribute('transform', `translate(${teraz[k][0]} ${teraz[k][1]}) rotate(${teraz[k][2]})`)
  $('[data-trojkat]').setAttribute('d', `M${teraz.L[0]} ${teraz.L[1]}L${teraz.Z[0]} ${teraz.Z[1]}L${teraz.P[0]} ${teraz.P[1]}Z`)
  const plaski = Math.abs(teraz.L[1] - teraz.Z[1]) + Math.abs(teraz.P[1] - teraz.Z[1]) < 60
  $('[data-opisy]').innerHTML = PARY.filter((_, i) => !(plaski && i === 2)).map(([a, b]) => { const x = (teraz[a][0] + teraz[b][0]) / 2, y = (teraz[a][1] + teraz[b][1]) / 2 + (a === 'P' ? 34 : 0); return `<g transform="translate(${x} ${y})"><rect x="-58" y="-23" width="116" height="46" rx="23" fill="#f04e23"/><text y="9" text-anchor="middle" fill="#fff">${metry(teraz[a], teraz[b]).toFixed(1).replace('.', ',')} m</text></g>` }).join('') + Object.keys(NAZWY).map((k) => { const [x, y, r] = teraz[k]; return r > 45 ? `<text x="${x - 78}" y="${y + 9}" text-anchor="end">${NAZWY[k]}</text>` : r < -45 ? `<text x="${x + 78}" y="${y + 9}">${NAZWY[k]}</text>` : `<text x="${x}" y="${y + (y > 200 ? 88 : 100)}" text-anchor="middle">${NAZWY[k]}</text>` }).join('')
}
function wybierz(k) {
  const u = UKLADY[k], od = structuredClone(teraz), t0 = performance.now(), czas = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 650
  document.querySelectorAll('[data-u]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.u === k))
  $('[data-szafki]').innerHTML = u.szafki.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#d9a566" stroke="#16181a" stroke-width="5"/>`).join('')
  const suma = PARY.reduce((s, [a, b]) => s + metry(u[a], u[b]), 0)
  $('[data-wynik]').innerHTML = `Pełna rundka to ${suma.toFixed(1).replace('.', ',')}&nbsp;m, czyli około <b>${Math.round(suma / .7)}&nbsp;kroków</b>`
  cancelAnimationFrame(id)
  const krok = (t) => { const f = Math.min(1, Math.max(0, (t - t0) / czas)), s = 1 - (1 - f) ** 3; for (const r in teraz) teraz[r] = od[r].map((v, i) => v + (u[r][i] - v) * s); rysuj(); if (f < 1) id = requestAnimationFrame(krok) }
  id = requestAnimationFrame(krok)
}
$('[data-uklady]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) wybierz(b.dataset.u) })
rysuj(); wybierz('l')
