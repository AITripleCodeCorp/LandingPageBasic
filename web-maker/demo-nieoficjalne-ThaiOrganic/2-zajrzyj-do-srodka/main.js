import { $, $$, t, img, zl, kafel, src } from '../../src/thai/wspolne.js'
import { ZABIEGI, GRUPY, KOBIDO, ZDJECIA } from '../../src/thai/dane.js'

// Hero: trzy kolumny zdjęć, każda jest powtórzona dwa razy, żeby pętla nie miała szwu
const KOL = [['salon-recepcja', 'przedramie-pion', 'salon-herbata', 'k-geisha'], ['ramiona-pion', 'bala', 'twarz-pion', 'salon-pijalnia'], ['balijski', 'salon-lustro', 'lokiec-pion', 'k-sakura']]
$('.kolumny').innerHTML = KOL.map((k) => `<div><div>${[...k, ...k].map((n) => img(n, '', 'decoding="async"')).join('')}</div></div>`).join('')
$('.stoj').addEventListener('click', (e) => { const stoi = $('.hero').classList.toggle('stoi'); e.target.setAttribute('aria-pressed', stoi); e.target.textContent = stoi ? 'Włącz zdjęcia' : 'Zatrzymaj zdjęcia' })

const DROGA = [
  ['salon-recepcja', 'Recepcja', 'Bambusowa lada, wiklinowe lampy i mapa świata z mchu. Tu zaczyna się wizyta.'],
  ['salon-lustro', 'Łazienka', 'Przed masażem i po nim możesz wziąć prysznic.'],
  ['bala', 'Pokój z balą', 'Ciepłe światło, dwa stoły do masażu i drewniana wanna z hydromasażem.'],
  ['przedramie', 'Masaż', 'Od 60 minut do 2 godzin. Delikatnie albo mocno, jak wolisz.'],
  ['salon-herbata', 'Herbata po masażu', 'Wiklinowe fotele wśród roślin. Nie trzeba się spieszyć do wyjścia.'],
  ['salon-pijalnia', 'Pijalnia ziół', 'Zioła, herbaty i kosmetyki, których salon używa do masażu.'],
]
const droga = $('.droga')
droga.innerHTML = DROGA.map(([f, n, o]) => `<li>${img(f, n)}<h3>${n}</h3><p>${t(o)}</p></li>`).join('')
$$('.strzalki button').forEach((b, i) => b.addEventListener('click', () => droga.scrollBy({ left: (i ? 1 : -1) * (droga.children[1].offsetLeft - droga.children[0].offsetLeft), behavior: 'smooth' })))

const DZIALY = [['', 'Wszystkie'], ['salon', 'Salon'], ['cialo', 'Masaż ciała'], ['twarz', 'Masaż twarzy']]
const pokaz = (d) => { $('.sciana').innerHTML = ZDJECIA.filter((z) => !d || z[2] === d).map((z) => kafel(z)).join(''); $$('.filtry button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.d === d)) }
$('.filtry').innerHTML = DZIALY.map(([d, n]) => `<button data-d="${d}">${n}</button>`).join('')
$('.filtry').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pokaz(b.dataset.d) })
pokaz('')

// Lista masaży: rozwinięty masaż pokazuje swoje zdjęcie po lewej (na telefonie w środku)
$('.m-lista').innerHTML = GRUPY.map(([g, n]) => `<h3>${n}</h3>${ZABIEGI.filter((z) => z.g === g).map((z) => `<details name="masaz" data-f="${z.foto}"><summary><b>${t(z.nazwa)}</b><span>${z.ceny.length > 1 ? 'od&nbsp;' : ''}${zl(z.ceny[0][1])}</span></summary><div><img src="${src(z.foto)}" alt="" loading="lazy"><p>${t(z.opis)}</p><p class="ceny">${z.ceny.map(([m, c]) => `<span>${m}&nbsp;min <b>${zl(c)}</b></span>`).join('')}</p></div></details>`).join('')}`).join('')
const foto = (n) => { const ost = $('.m-foto img:last-child'); if (ost?.src.endsWith(`/${n}.webp`)) return; $('.m-foto').insertAdjacentHTML('beforeend', img(n, '', 'decoding="async"')); if ($$('.m-foto img').length > 2) $('.m-foto img').remove() }
$$('.m-lista details').forEach((d) => d.addEventListener('toggle', () => { if (d.open) foto(d.dataset.f) }))
$('.m-lista details').open = true; foto('balijski')
$('.twarz ul').innerHTML = KOBIDO.map((k) => `<li>${img(k.foto, `Kobido ${k.nazwa}`)}<h3>${k.nazwa}</h3><p>${t(`Skóra ${k.skora.toLowerCase()}`)}</p><p>60&nbsp;min <b>${zl(k.ceny[0][1])}</b>, 90&nbsp;min <b>${zl(k.ceny[1][1])}</b></p></li>`).join('')
