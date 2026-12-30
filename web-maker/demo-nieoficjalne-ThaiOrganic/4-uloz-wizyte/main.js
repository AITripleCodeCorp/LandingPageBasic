import { $, $$, t, img, zl, booksy, kafel, cennik, zabieg } from '../../src/thai/wspolne.js'
import { KOBIDO, ZDJECIA } from '../../src/thai/dane.js'

const kob = KOBIDO.map((k) => ({ ...k, nazwa: `Kobido ${k.nazwa}`, krotko: `Skóra ${k.skora.toLowerCase()}, ${k.efekt.toLowerCase()}` }))
const CELE = [
  ['Odpocząć', ['balijski', 'mango', 'baobab', 'olej', 'ajurweda', 'cbd'].map(zabieg)],
  ['Rozluźnić plecy', ['kregoslup', 'tybetanski', 'lomi', 'tajski'].map(zabieg)],
  ['Dojść do siebie po treningu', ['syberyjski', 'witamina', 'lomi'].map(zabieg)],
  ['Zadbać o twarz', [...kob, zabieg('peelingtwarzy')]],
  ['Przyjść we dwoje', ['dwoje', 'dwojemango'].map(zabieg)],
]
const KAPIELE = [['', 'Bez kąpieli'], ['ziołowa', 'Zioła'], ['kozie mleko i kwiaty', 'Kozie mleko i kwiaty'], ['kozie mleko i mango', 'Kozie mleko i mango']]
const [K_MIN, K_ZL] = zabieg('kapiel').ceny[0]
const stan = { cel: 0, z: CELE[0][1][0], min: 90, kapiel: '' }
const czas = (m) => [Math.floor(m / 60) && `${Math.floor(m / 60)}&nbsp;godz.`, m % 60 && `${m % 60}&nbsp;min`].filter(Boolean).join(' ')
const pigulka = (grupa, w, n, jest) => `<label><input type="radio" name="${grupa}" value="${w}"${jest ? ' checked' : ''}><span>${n}</span></label>`

function rysuj(co) {
  const { z } = stan
  if (!z.ceny.some(([m]) => m === stan.min)) stan.min = z.ceny[0][0]
  if (co === 'cel') $('.p-masaze').innerHTML = CELE[stan.cel][1].map((x) => `<label><input type="radio" name="masaz" value="${x.id}"${x === z ? ' checked' : ''}><span><b>${t(x.nazwa)}</b><small>${t(x.krotko)}</small></span></label>`).join('')
  if (co === 'cel' || co === 'masaz') $('.p-czas').innerHTML = z.ceny.map(([m]) => pigulka('czas', m, `${m}&nbsp;min`, m === stan.min)).join('')
  const foto = stan.kapiel && co === 'kapiel' ? 'bala' : z.foto
  if ($('.p-foto').dataset.n !== foto) { $('.p-foto').dataset.n = foto; $('.p-foto').insertAdjacentHTML('beforeend', img(foto, '', 'decoding="async"')); if ($$('.p-foto img').length > 2) $('.p-foto img').remove() }
  const cena = z.ceny.find(([m]) => m === stan.min)[1], razem = stan.min + (stan.kapiel ? K_MIN : 0)
  $('.bilet').innerHTML = `<h2>Twoja wizyta</h2><p class="b-opis">${t(z.opis)}</p>
    <div class="os" aria-hidden="true">${stan.kapiel ? `<i class="woda" style="flex:${K_MIN}">${K_MIN}</i>` : ''}<i style="flex:${stan.min}">${stan.min}&nbsp;min</i></div>
    <dl>${stan.kapiel ? `<div><dt>Kąpiel w&nbsp;bali: ${t(stan.kapiel)}</dt><dd>${zl(K_ZL)}</dd></div>` : ''}<div><dt>${t(z.nazwa)}, ${stan.min}&nbsp;min</dt><dd>${zl(cena)}</dd></div></dl>
    <p class="suma"><span>${czas(razem)}</span><b>${zl(cena + (stan.kapiel ? K_ZL : 0))}</b></p>${booksy('Wybierz termin na Booksy')}`
}
$('.cele').innerHTML = CELE.map(([n], i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${n}</button>`).join('')
$('.p-kapiel').innerHTML = KAPIELE.map(([w, n]) => pigulka('kapiel', w, t(n), !w)).join('')
$('.cele').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; stan.cel = +b.dataset.i; stan.z = CELE[stan.cel][1][0]; $$('.cele button').forEach((x) => x.setAttribute('aria-pressed', x === b)); rysuj('cel') })
$('.p-wybor').addEventListener('change', ({ target: { name, value } }) => { if (name === 'masaz') stan.z = CELE[stan.cel][1].find((x) => x.id === value); if (name === 'czas') stan.min = +value; if (name === 'kapiel') stan.kapiel = value; rysuj(name) })
rysuj('cel')

const RYTUAL = [['kurkuma', 60, 'Masaż balijski', 'Całe ciało, z kremem z kurkumą.'], ['skronie', 30, 'Masaż twarzy', 'Technika liftingująca i limfatyczna, z kremem z kolagenem.'], ['stopa', 30, 'Refleksologia stóp', 'Z żeń-szeniem, na zmęczone nogi.']]
$('.rytual ol').innerHTML = RYTUAL.map(([f, m, n, o]) => `<li style="--m:${m}">${img(f, n)}<b>${m}&nbsp;min</b><h3>${n}</h3><p>${t(o)}</p></li>`).join('')
$('.s-foto').innerHTML = ['salon-herbata', 'salon-recepcja', 'bala', 'salon-pijalnia', 'salon-lustro', 'odpoczynek', 'balijski', 'salon-rosliny'].map((n) => kafel(ZDJECIA.find((z) => z[0] === n))).join('')
$('.cennik').innerHTML = cennik()
