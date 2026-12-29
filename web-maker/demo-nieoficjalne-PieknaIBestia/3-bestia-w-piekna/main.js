import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, rozmiary, szczeniak, koty } from '../../src/firmy/piekna.js'

const $ = (s) => document.querySelector(s)

// Ta sama twarz w dwóch fryzurach. Kudły mają stały układ, więc obrazek zawsze wygląda tak samo.
const los = (i) => { const x = Math.sin(i * 127.1) * 43758.5; return x - Math.floor(x) }
const pkt = (kat, r) => `${(Math.sin(kat) * r).toFixed(1)} ${(-Math.cos(kat) * r * 1.02).toFixed(1)}`
const kudly = (ile, r1, r2, ziarno) => `M${Array.from({ length: ile * 2 }, (_, i) => pkt((i / (ile * 2)) * Math.PI * 2 + (los(i + ziarno) - .5) * .09, i % 2 ? r1 * (.94 + los(i * 3 + ziarno) * .1) : r2 * (.8 + los(i * 7 + ziarno) * .3))).join('L')}Z`
const loczki = (ile, r, m) => Array.from({ length: ile }, (_, i) => { const [x, y] = pkt((i / ile) * Math.PI * 2, r).split(' '); return `<circle cx="${x}" cy="${y}" r="${m}"/>` }).join('')
const pysk = (y) => `<ellipse cx="0" cy="${y + 62}" rx="66" ry="50" fill="#fff4e2"/><path d="M-26 ${y + 26}q26-15 52 0 3 26-26 36-29-10-26-36z" fill="#231015"/><path d="M0 ${y + 62}v18M-30 ${y + 78}q15 18 30 2 15 16 30-2" fill="none" stroke="#231015" stroke-width="6" stroke-linecap="round"/>`
const bestia = `<g><rect x="-300" y="-300" width="600" height="600" fill="#431019"/><path d="${kudly(34, 196, 268, 3)}" fill="#6b4630"/><path d="${kudly(27, 142, 212, 40)}" fill="#8a5d3d"/><path d="${kudly(21, 98, 158, 80)}" fill="#a87850"/>${pysk(24)}<circle cx="-54" cy="-8" r="13" fill="#231015"/><circle cx="56" cy="-10" r="13" fill="#231015"/><path d="M-128-96-92 26-76-70-46 34-34-84-6 6 10-92 40 30 48-78 84 32 92-80 124-88 60-160-70-158z" fill="#8a5d3d"/><path d="M-92 118-70 190-48 128-20 206 2 136 28 204 48 126 78 186 92 112 40 134-44 134z" fill="#6b4630"/></g>`
const piekna = `<g><rect x="-300" y="-300" width="600" height="600" fill="#f3cfc4"/><ellipse cx="-158" cy="52" rx="56" ry="112" fill="#a87850" transform="rotate(10 -158 40)"/><ellipse cx="158" cy="52" rx="56" ry="112" fill="#a87850" transform="rotate(-10 158 40)"/><g fill="#d3a273"><circle r="150"/>${loczki(18, 146, 27)}</g><g fill="#c18e60"><circle cy="-140" r="62"/><circle cx="-46" cy="-126" r="42"/><circle cx="46" cy="-126" r="42"/></g>${pysk(24)}<circle cx="-54" cy="-8" r="16" fill="#231015"/><circle cx="54" cy="-8" r="16" fill="#231015"/><circle cx="-49" cy="-14" r="5" fill="#fff"/><circle cx="59" cy="-14" r="5" fill="#fff"/><path d="M0-198-62-238q-16-6-16 12v44q0 18 16 12L0-198 62-238q16-6 16 12v44q0 18-16 12z" fill="#8f1d33"/><circle cy="-198" r="17" fill="#6d1226"/></g>`
$('[data-obraz]').innerHTML = [bestia, piekna].map((p) => `<svg viewBox="-300 -300 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${p}</svg>`).join('')

const suwak = $('[data-grzebien]')
const ustaw = () => { $('[data-portret]').style.setProperty('--x', suwak.value + '%'); suwak.setAttribute('aria-valuetext', `Uczesane w ${suwak.value} procentach`) }
suwak.addEventListener('input', ustaw)
ustaw()

const wiersz = (n, c) => `<div><dt>${n}</dt><dd>${c}</dd></div>`
$('[data-spis]').innerHTML = [
  ...rozmiary.map((r) => [`Pies ${r.nazwa.toLowerCase()}, ${r.waga}`, r.rasy, r.zabiegi.map((z) => wiersz(z.nazwa, z.ceny.length > 1 ? `<span>Standard od ${z.ceny[0]}&nbsp;zł</span><span>Premium od ${z.ceny[1]}&nbsp;zł</span>` : `od ${z.ceny[0]}&nbsp;zł`)).join('')]),
  ['Szczeniak', 'wizyta adaptacyjna, od 8. tygodnia życia', szczeniak.map(([w, zl]) => wiersz(w, `od ${zl}&nbsp;zł`)).join('')],
  ['Kot', 'krótkowłosy i długowłosy', koty.map(([w, zl]) => wiersz(w, `od ${zl}&nbsp;zł`)).join('')],
].map(([n, o, d]) => `<section><h3>${n.replace(/ kg/, '&nbsp;kg')}</h3><p>${bezSierot(o)}</p><dl>${d}</dl></section>`).join('')
wspolne(firma)
