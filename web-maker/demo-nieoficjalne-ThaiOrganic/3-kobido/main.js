import { $, $$, t, img, zl, booksy, kafel, cennik, zabieg } from '../../src/thai/wspolne.js'
import { KOBIDO, ZDJECIA } from '../../src/thai/dane.js'
import { dlonie, RUCHY, ETAPY } from '../../src/thai/twarz.js'
import { petla } from '../../src/ruch.js'

const bezRuchu = matchMedia('(prefers-reduced-motion: reduce)').matches
// Tło, tusz, ruch dłoni, jasny odcień
const KOLORY = { ikigai: ['#b3dcf4', '#0e3a63', '#1f7fc4', '#eaf6fd'], sakura: ['#ffc4cf', '#7c1238', '#e03d74', '#fff0f3'], kaizen: ['#c8e0a8', '#23421a', '#4f8f2a', '#f2f8ea'], geisha: ['#ffdb5c', '#5a2a05', '#d9730d', '#fff8dd'] }
const male = (x) => (/PDRN|C$/.test(x) ? x : x.toLowerCase())
const ceny = (k) => `<dl class="ceny">${k.ceny.map(([m, c]) => `<div><dt>${m}&nbsp;min</dt><dd>${zl(c)}</dd></div>`).join('')}</dl>`

$('.skory').innerHTML = KOBIDO.map((k) => `<button type="button" data-id="${k.id}">${k.skora}</button>`).join('')
$('.cztery ul').innerHTML = KOBIDO.map((k) => `<li style="--t:${KOLORY[k.id][0]};--c:${KOLORY[k.id][1]}">${img(k.foto, `Masaż kobido ${k.nazwa}`)}<div><h3>${k.nazwa}</h3><p>${t(k.sens)}</p><dl><div><dt>Skóra</dt><dd>${k.skora.toLowerCase()}</dd></div><div><dt>Efekt</dt><dd>${k.efekt.toLowerCase()}</dd></div><div><dt>Składniki</dt><dd>${k.skladniki.map(male).join(', ')}</dd></div><div><dt>60&nbsp;min</dt><dd>${zl(k.ceny[0][1])}</dd></div><div><dt>90&nbsp;min</dt><dd>${zl(k.ceny[1][1])}</dd></div></dl><button type="button" class="btn" data-id="${k.id}">Zobacz ${k.nazwa}</button></div></li>`).join('')
$('.s-foto').innerHTML = ['salon-recepcja', 'salon-herbata', 'bala', 'twarz-pion', 'salon-pijalnia', 'salon-lustro'].map((n) => kafel(ZDJECIA.find((z) => z[0] === n))).join('')
$('.cen .cennik').innerHTML = cennik(undefined, false)

const gorna = dlonie($('#twarz'))
petla($('#twarz'), (czas) => { bezRuchu && !czas ? gorna.calosc() : gorna.klatka(czas) })
function wybierz(id) {
  const k = KOBIDO.find((x) => x.id === id), s = document.documentElement.style
  ;['--t', '--c', '--ruch', '--j'].forEach((n, i) => s.setProperty(n, KOLORY[id][i]))
  $$('.skory button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === id))
  gorna.ustaw(RUCHY[id])
  $('.wynik').innerHTML = `<p class="efekt">${k.efekt}</p><h2>${k.nazwa}</h2><p>${t(k.opis)}</p>${ceny(k)}${booksy('Umów wizytę')}`
  $('.blisko .sz').innerHTML = `<figure>${img(k.foto, `Masaż kobido ${k.nazwa}`, 'decoding="async"')}</figure>
    <div class="b-t"><h2>Kobido ${k.nazwa} z&nbsp;bliska</h2><p class="sklad">${k.skladniki[0]} i&nbsp;${male(k.skladniki[1])}</p><ul>${k.daje.map((x) => `<li>${t(x)}</li>`).join('')}</ul></div>
    <div class="seria"><h3>Efekt po ${k.wizyty[0]}–${k.wizyty[1]} masażach</h3><div class="kropki" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i class="${i < k.wizyty[0] ? 'pewna' : i < k.wizyty[1] ? 'moze' : ''}" style="--o:${i * 60}ms"></i>`).join('')}</div><p>${t('Tyle masaży podaje salon. Zaleca 1–2 wizyty w tygodniu i krem z tej samej serii w domu.')}</p></div>`
}
$('.skory').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) wybierz(b.dataset.id) })
$('.cztery ul').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { wybierz(b.dataset.id); $('#start').scrollIntoView() } })
wybierz('sakura')

// Przebieg: etap, który jest najbliżej środka ekranu, prowadzi dłonie po przyklejonej twarzy
const dolna = dlonie($('#twarz2')), z = zabieg('peelingtwarzy')
$('.etapy').innerHTML = ETAPY.map((e, i) => `<li data-i="${i}"><h3>${e.nazwa}</h3><p>${t(e.opis)}</p></li>`).join('')
$('.p-cena').innerHTML = `<b>${z.nazwa}</b>, ${z.ceny[0][0]}&nbsp;min, ${zl(z.ceny[0][1])} ${booksy('Umów wizytę')}`
let etap = -1, start = 0
const ustawEtap = (i) => { if (i === etap) return; etap = i; start = undefined; dolna.ustaw(ETAPY[i].ruchy); $$('.etapy li').forEach((l, j) => l.toggleAttribute('data-teraz', j === i)) }
const srodek = () => { const cel = innerHeight * (innerWidth < 861 ? .72 : .5); let naj = 0, d = 1e9; $$('.etapy li').forEach((l, i) => { const r = l.getBoundingClientRect(), o = Math.abs(r.top + r.height / 2 - cel); if (o < d) { d = o; naj = i } }); ustawEtap(naj) }
addEventListener('scroll', srodek, { passive: true }); addEventListener('resize', srodek); srodek()
petla($('#twarz2'), (czas) => { start ??= czas; bezRuchu && !czas ? dolna.calosc() : dolna.klatka(czas - start) })
