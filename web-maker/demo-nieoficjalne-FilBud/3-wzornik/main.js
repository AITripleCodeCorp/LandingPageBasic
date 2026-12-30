import { wspolne } from '../../src/firma.js'
import { $, $$, menu, obraz, powieksz, typografia } from '../../src/strona.js'
import { firma, uslugi } from '../../src/firmy/filbud.js'

const JASNY = '#ffffff', CIEMNY = '#1b1b1b'
// Kolory są zdjęte ze zdjęć. tusz: kolor napisu na próbce (kontrast min. 4,5:1), mala: zdjęcie w małej rozdzielczości
const PROBKI = [
  { nazwa: 'Turkus z pokoju', kolor: '#1f6b78', tusz: JASNY, usluga: 'Malowanie', img: 'turkus', poz: '72% 50%', opis: 'Jedna mocna ściana, reszta spokojna. Malujemy ściany i sufity.' },
  { nazwa: 'Kawa w pasy', kolor: '#b59a80', tusz: CIEMNY, usluga: 'Ściany dekoracyjne', img: 'pasy', poz: '50% 42%', opis: 'Pasy pomalowane od listwy po sufit.' },
  { nazwa: 'Kamień', kolor: '#cfc4b0', tusz: CIEMNY, usluga: 'Ściana z kamienia', img: 'kamien', poz: '50% 30%', opis: 'Kamień na ścianie, a nad nim światło w suficie.' },
  { nazwa: 'Krata', kolor: '#9db0b5', tusz: CIEMNY, usluga: 'Tapety', img: 'krata-sciana', poz: '80% 50%', opis: 'Tapeta w kratę od rogu do rogu.' },
  { nazwa: 'Jodełka', kolor: '#a3652a', tusz: JASNY, usluga: 'Podłogi', img: 'jodelka', poz: '50% 50%', opis: 'Parkiet w jodełkę i listwy przy ścianie.' },
  { nazwa: 'Las we mgle', kolor: '#2e3b2c', tusz: JASNY, usluga: 'Fototapety', img: 'fototapeta-las', poz: '50% 62%', mala: true, opis: 'Fototapeta na całej ścianie.' },
  { nazwa: 'Marmur', kolor: '#dedad2', tusz: CIEMNY, usluga: 'Łazienki', img: 'marmur', poz: '50% 34%', opis: 'Płytki z rysunkiem marmuru i światło w narożniku.' },
]
// Kolory kwadratów przy usługach, w kolejności z danych firmy
const KWADRATY = ['#1f6b78', '#dedad2', '#9db0b5', '#cfc4b0', '#8b8f86', '#a3652a', '#b8b5ad', '#b59a80', '#2e3b2c']
const ZESTAWY = [
  { nazwa: 'Drewno, szarość, miedź', img: 'okno-start', w: 1300, h: 1170, alt: 'Łazienka z wanną, płytkami jak drewno i miedzianą armaturą', kolory: [['#473c24', 'Drewno'], ['#c9c4ba', 'Szarość'], ['#a9673b', 'Miedź']] },
  { nazwa: 'Krata, biel, jodełka', img: 'krata', w: 1300, h: 1733, alt: 'Pokój z tapetą w kratę i parkietem w jodełkę', kolory: [['#9db0b5', 'Krata'], ['#edeae4', 'Biel'], ['#a3652a', 'Jodełka']] },
  { nazwa: 'Beż, jasny gres, dąb', img: 'bezowa', w: 1056, h: 1504, alt: 'Beżowa łazienka z prysznicem i szafką w kolorze dębu', kolory: [['#a08b7a', 'Beż'], ['#d9cdbf', 'Gres'], ['#b4793f', 'Dąb']] },
]
const foto = (p) => `<img src="${obraz(`filbud/${p.img}.webp`)}" alt="" width="900" height="900" style="object-position:${p.poz}">`

wspolne(firma, { pasek: false })
$('[data-wzornik]').innerHTML = PROBKI.map((p, i) => `<button type="button" class="probka${p.mala ? ' mala' : ''}" aria-pressed="false" style="--k:${p.kolor};--t:${p.tusz};--i:${i}">${foto(p)}<span><b>${p.nazwa}</b><small>${p.usluga}</small></span></button>`).join('')
$('[data-uslugi]').innerHTML = Object.values(uslugi).map(([n, o], i) => `<li style="--k:${KWADRATY[i]}"><i aria-hidden="true"></i><h3>${n}</h3><p>${o}</p><a href="${firma.cta.href}" aria-label="Zapytaj o: ${n}">Zapytaj</a></li>`).join('')
$('[data-zestawy]').innerHTML = ZESTAWY.map((z) => `<article><button type="button" data-duze="${z.nazwa}"><img src="${obraz(`filbud/${z.img}.webp`)}" alt="${z.alt}" width="${z.w}" height="${z.h}" loading="lazy"></button><h3>${z.nazwa}</h3><ul>${z.kolory.map(([k, n]) => `<li><i style="background:${k}"></i><span>${n}</span></li>`).join('')}</ul></article>`).join('')

const guziki = $$('.probka'), pasy = $('.wzornik'), opis = $('[data-opis]'), duza = $('[data-duza]')
function wybierz(n) {
  const p = PROBKI[n], r = document.documentElement.style
  r.setProperty('--probka', p.kolor); r.setProperty('--na-probce', p.tusz)
  guziki.forEach((g, i) => g.setAttribute('aria-pressed', i === n))
  pasy.style.setProperty('--kolumny', PROBKI.map((_, i) => i === n ? '6fr' : '1fr').join(' '))
  duza.classList.toggle('mala', !!p.mala); duza.innerHTML = foto(p)
  opis.innerHTML = `<h2>${p.nazwa}</h2><p>${p.opis}<small>${p.usluga}</small></p><a class="btn" href="${firma.cta.href}">Chcę podobnie</a>`
  $('[data-nazwa]').textContent = p.nazwa
  typografia(opis)
}
guziki.forEach((g, i) => {
  g.addEventListener('click', () => wybierz(i))
  g.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + guziki.length) % guziki.length; guziki[n].focus(); wybierz(n) } })
})
wybierz(1)
menu(); powieksz(); typografia()
