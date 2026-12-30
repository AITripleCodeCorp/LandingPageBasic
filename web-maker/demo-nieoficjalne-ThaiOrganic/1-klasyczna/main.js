import { $, $$, t, img, zl, kafel, cennik, zabieg } from '../../src/thai/wspolne.js'
import { ZABIEGI, GRUPY, KOBIDO, ZDJECIA, ZESPOL } from '../../src/thai/dane.js'

const ceny = (c) => c.map(([m, x]) => `<span>${m}&nbsp;min <b>${zl(x)}</b></span>`).join('')
const karta = (z) => `<li>${img(z.foto, z.nazwa)}<h3>${t(z.nazwa)}</h3><p class="kr">${t(z.krotko)}</p><p>${t(z.opis)}</p><p class="ceny">${ceny(z.ceny)}</p></li>`
const pokaz = (g) => {
  $('.karty').innerHTML = ZABIEGI.filter((z) => z.g === g).map(karta).join('')
  $$('.filtry button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.g === g))
}
$('.filtry').innerHTML = GRUPY.map(([g, n]) => `<button data-g="${g}">${n}</button>`).join('')
$('.filtry').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pokaz(b.dataset.g) })
pokaz('cialo')
$('.kobido ul').innerHTML = KOBIDO.map((k) => `<li><h3>${k.nazwa}</h3><p>Skóra ${k.skora.toLowerCase()}. Efekt: ${k.efekt.toLowerCase()}.</p><p class="ceny">${ceny(k.ceny)}</p></li>`).join('')
$('.mozaika').innerHTML = ['salon-recepcja', 'salon-herbata', 'salon-pijalnia', 'bala', 'salon-lustro', 'salon-rosliny'].map((n) => kafel(ZDJECIA.find((z) => z[0] === n))).join('')
$('.we-dwoje ul').innerHTML = ['dwoje', 'dwojemango', 'kapiel'].map(zabieg).map((z) => `<li><h3>${z.nazwa}</h3><p class="ceny">${ceny(z.ceny)}</p></li>`).join('')
$('.zespol ul').innerHTML = ZESPOL.map(([f, n]) => `<li>${img(f, `Terapeutka ${n}`)}<b>${n}</b></li>`).join('')
$('.cennik').innerHTML = cennik()
