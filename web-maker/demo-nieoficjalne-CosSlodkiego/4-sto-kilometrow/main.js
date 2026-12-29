import { wspolne } from '../../src/firma.js'
import { firma } from '../../src/firmy/cos.js'
import { tort } from '../../src/firmy/cos-tort.js'

const $ = (s) => document.querySelector(s)
// Prawdziwe położenie: szerokość i długość geograficzna. Promień kremu to 100 km w linii prostej.
const SRODEK = [50.0138, 20.9869], R = 380
const MIASTA = { Bochnia: [49.969, 20.4304], Brzesko: [49.9692, 20.6063], 'Busko-Zdrój': [50.4705, 20.7187], 'Dąbrowa Tarnowska': [50.1746, 20.9863], Dębica: [50.0515, 21.4114], Gorlice: [49.6546, 21.1597], Jasło: [49.745, 21.4724], Kielce: [50.8661, 20.6286], Kraków: [50.0647, 19.945], Krosno: [49.6887, 21.7706], Limanowa: [49.7062, 20.4221], Mielec: [50.2871, 21.4238], 'Nowy Sącz': [49.6218, 20.6971], 'Nowy Targ': [49.4774, 20.0323], Rzeszów: [50.0413, 21.999], Sanok: [49.5557, 22.2057], Tarnobrzeg: [50.573, 21.679], Zakopane: [49.2992, 19.9496] }
const punkt = ([sz, dl]) => { const x = (dl - SRODEK[1]) * Math.cos((SRODEK[0] * Math.PI) / 180) * 111.32, y = (sz - SRODEK[0]) * 111.32; return { km: Math.hypot(x, y), x: (x * R) / 100, y: (-y * R) / 100 } }
const M = Object.fromEntries(Object.entries(MIASTA).map(([n, w]) => [n, punkt(w)]))

const krem = (r, ile, m, kolor) => Array.from({ length: ile }, (_, i) => { const k = (i / ile) * Math.PI * 2, x = Math.cos(k) * r, y = Math.sin(k) * r; return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${m}" fill="${kolor}"/><circle r="${m * .66}" fill="#fff" opacity=".5"/><circle r="${m * .3}" fill="#fff"/></g>` }).join('')
const blat = `<circle r="420" fill="#e98a35"/><circle r="408" fill="#fff"/><circle r="${R + 6}" fill="#f7d9c0"/><circle r="${R - 2}" fill="#fff3e2"/>${[75, 50, 25].map((km, i) => `<circle r="${(km * R) / 100}" fill="${['#ffe3cf', '#ffcfc4', '#ffb3ae'][i]}"/>`).join('')}${krem(R - 6, 52, 21, '#ffc9c2')}`
$('[data-mapa]').innerHTML = `<defs><clipPath id="kawalek"><path d="M0 0L600-150A620 620 0 0 1 600 150z"/></clipPath><mask id="reszta"><rect x="-460" y="-460" width="920" height="920" fill="#fff"/><path data-dziura d="M0 0L600-150A620 620 0 0 1 600 150z" fill="#000"/></mask></defs>
  <ellipse cx="10" cy="22" rx="430" ry="430" fill="#c96a1e" opacity=".35"/><circle r="432" fill="#fff"/><circle r="432" fill="#ffe9d3"/>
  <g mask="url(#reszta)">${blat}</g><g data-kawalek><g data-obrot><g clip-path="url(#kawalek)"><g data-odwrot>${blat}</g></g></g></g>
  <g class="skala" text-anchor="middle">${[25, 50, 75].map((km) => `<text y="${(km * R) / 100 - 9}">${km} km</text>`).join('')}</g>
  ${Object.entries(M).filter(([, m]) => m.km <= 100).map(([n, m]) => { const nad = ['Kraków', 'Brzesko'].includes(n), pod = nad || ['Rzeszów', 'Tarnobrzeg', 'Krosno'].includes(n), lewo = ['Bochnia', 'Limanowa', 'Nowy Sącz', 'Busko-Zdrój'].includes(n); return `<g class="miasto" data-n="${n}" transform="translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})"><circle r="26" fill="transparent"/><circle class="jag" r="12"/><circle r="3.6" cx="-3" cy="-4" fill="#b9bdf2"/><text ${pod ? `y="${nad ? -22 : 38}" text-anchor="middle"` : `x="${lewo ? -20 : 20}" y="7" text-anchor="${lewo ? 'end' : 'start'}"`}>${n}</text></g>` }).join('')}
  <g class="dom"><circle r="22" fill="#d7263d"/><circle r="6" cx="-6" cy="-7" fill="#ff9aa5"/><text y="52" text-anchor="middle">Tarnów</text></g>`
$('[data-miasto]').innerHTML = `<option value="Tarnów">Tarnów</option>${Object.keys(M).map((n) => `<option>${n}</option>`).join('')}`
$('[data-torty]').innerHTML = [
  ['Torty weselne', 'Kilka pięter na Wasz dzień.', { kolory: ['#fff', '#ffd2c9', '#fff'], ozdoba: 'kwiaty' }],
  ['Autorskie projekty', 'Wymyślamy je sami, od szkicu.', { kolory: ['#ffb3ae', '#fff3e2'], ozdoba: 'polewa', polewa: '#3a3f9e' }],
  ['Degustacje', 'Spróbujesz, zanim zamówisz.', { kolory: ['#fff3e2'], ozdoba: 'owoce', h0: 150 }],
].map(([t, o, k]) => `<li><svg viewBox="30 ${[150, 270, 370][k.kolory.length === 3 ? 0 : k.kolory.length === 2 ? 1 : 2]} 540 ${[570, 450, 350][k.kolory.length === 3 ? 0 : k.kolory.length === 2 ? 1 : 2]}" aria-hidden="true">${tort({ patera: '#ffb45e', ...k })}</svg><h3>${t}</h3><p>${o}</p></li>`).join('')
wspolne(firma)

function wybierz(n) {
  const m = M[n], kat = m ? (Math.atan2(m.y, m.x) * 180) / Math.PI : 0, blisko = !m || m.km <= 100
  $('[data-miasto]').value = n
  document.querySelectorAll('[data-n]').forEach((g) => g.classList.toggle('wybrane', g.dataset.n === n))
  $('[data-dziura]').setAttribute('transform', `rotate(${kat})`); $('[data-obrot]').setAttribute('transform', `rotate(${kat})`); $('[data-odwrot]').setAttribute('transform', `rotate(${-kat})`)
  $('[data-dziura]').style.display = m && blisko ? '' : 'none'
  $('[data-kawalek]').style.cssText = m && blisko ? `transform: translate(${Math.cos((kat * Math.PI) / 180) * 34}px, ${Math.sin((kat * Math.PI) / 180) * 34}px)` : 'display: none'
  $('[data-odp]').innerHTML = !m ? 'Jesteśmy na miejscu.' : blisko ? `<b>${Math.round(m.km)}&nbsp;km</b> w&nbsp;linii prostej. Dojedziemy.` : `<b>${Math.round(m.km)}&nbsp;km</b> w&nbsp;linii prostej, czyli trochę za daleko. Zapytaj nas, co da się zrobić.`
}
$('[data-miasto]').addEventListener('change', (e) => wybierz(e.target.value))
$('[data-mapa]').addEventListener('click', (e) => { const g = e.target.closest('[data-n]'); if (g) wybierz(g.dataset.n) })
wybierz('Nowy Sącz')
