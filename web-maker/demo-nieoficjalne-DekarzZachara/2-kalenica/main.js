import { wspolne } from '../../src/firma.js'
import { $, $$, menu, obraz, powieksz, typografia, wejscia } from '../../src/strona.js'
import { firma, uslugi } from '../../src/firmy/zachara.js'

const NASZE = 'Nasza realizacja', STOCK = 'Zdjęcie poglądowe'
// usługa: [zdjęcie, opis zdjęcia, podpis, kadr]
const FOTO = {
  konstrukcje: ['wiezba', 'Drewniana więźba widziana z poddasza', STOCK],
  pokrycia: ['kalenica-i-komin', 'Dachówka i kalenica z kominem', NASZE, '38% 50%'],
  blacha: ['blacha-z-gory', 'Dach z blachy widziany z góry', NASZE, '60% 50%'],
  plaskie: ['plaski', 'Krawędzie płaskich dachów na tle nieba', STOCK, '20% 50%'],
  obrobki: ['lukarna', 'Komin i lukarna z obróbką z blachy', NASZE, '78% 50%'],
  okna: ['okna', 'Okna dachowe w ciemnej dachówce', STOCK, '60% 50%'],
  rynny: ['rynna-gora', 'Rynna i rura spustowa pod okapem', STOCK, '30% 50%'],
  remonty: ['polamane', 'Stare połamane dachówki po rozbiórce', STOCK],
}
const kadr = ([plik, alt, podpis, poz = '50% 50%'], k = '') => `<figure class="${k}"><img src="${obraz(`zachara/${plik}.webp`)}" alt="${alt}" style="object-position:${poz}" width="900" height="1100" loading="lazy"><figcaption class="podpis">${podpis}</figcaption></figure>`

wspolne(firma, { pasek: false })
const id = Object.keys(uslugi)
$('[data-uslugi]').innerHTML = id.map((u) => `<li><h3><button type="button" aria-pressed="false"><span>${uslugi[u][0]}</span></button></h3><p>${uslugi[u][1]}</p>${kadr(FOTO[u], 'w-wierszu')}</li>`).join('')
$('[data-ramka]').innerHTML = id.map((u) => kadr(FOTO[u])).join('')

const wiersze = $$('[data-uslugi] li'), ramki = $$('[data-ramka] figure'), szeroko = matchMedia('(min-width: 901px)')
const wybierz = (n) => wiersze.forEach((w, i) => { w.classList.toggle('wybrana', i === n); $('button', w).setAttribute('aria-pressed', i === n); ramki[i].classList.toggle('wybrana', i === n); ramki[i].inert = i !== n })
wiersze.forEach((w, i) => {
  w.addEventListener('mouseenter', () => szeroko.matches && wybierz(i))
  $('button', w).addEventListener('focus', () => szeroko.matches && wybierz(i))
  w.addEventListener('click', () => wybierz(!szeroko.matches && w.classList.contains('wybrana') ? -1 : i))
})
wybierz(0)

// Linia kalenicy przy nagłówkach sekcji
$$('[data-linia]').forEach((h) => h.insertAdjacentHTML('beforebegin', '<svg class="linia" viewBox="0 0 2000 48" aria-hidden="true"><path pathLength="1" d="M0 .5H1930L1998 48"/></svg>'))
wejscia('.linia', 0)

const gora = $('.gora'), przewin = () => gora.classList.toggle('pelna', scrollY > 80)
addEventListener('scroll', przewin, { passive: true }); przewin()
menu(); powieksz(); typografia()
