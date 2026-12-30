import { wspolne } from '../../src/firma.js'
import { $, $$, menu, obraz, powieksz, typografia } from '../../src/strona.js'
import { firma, uslugi } from '../../src/firmy/zachara.js'

// Domy na ulicy. w: szerokość (udział w rzędzie), h: wysokość, r: wysokość dachu, tynk: kolor ściany i panelu
const SPRAWY = [
  { nr: 1, nazwa: 'Buduję dom', img: 'laty', poz: '34% 60%', w: 1.1, h: 430, r: 118, tynk: '#7a2e2a', tusz: '#fff', opis: 'Robimy cały dach, od więźby po rynny.', robimy: ['Konstrukcja i prace ciesielskie', 'Pokrycie', 'Obróbki, okna i rynny'], powiedz: ['Gdzie stoi dom', 'Na jakim etapie jest budowa', 'Jakie pokrycie Ci się podoba'] },
  { nr: 3, nazwa: 'Dach przecieka', img: 'dwa-dachy', poz: '55% 50%', w: .92, h: 356, r: 84, tynk: '#4f6d79', tusz: '#fff', opis: 'Najpierw trzeba znaleźć miejsce, którym wchodzi woda.', robimy: ['Naprawa pokrycia', 'Obróbki przy kominie i ścianach'], powiedz: ['Gdzie pojawia się woda', 'Od kiedy', 'Czym kryty jest dach'] },
  { nr: 5, nazwa: 'Wymieniam pokrycie', img: 'polamane', poz: '50% 50%', w: 1.24, h: 392, r: 74, tynk: '#ffffff', tusz: '#2b2a28', opis: 'Zdejmujemy stare i kładziemy nowe.', robimy: ['Remont dachu', 'Dachówka albo blacha', 'Nowe obróbki'], powiedz: ['Czym dach jest kryty teraz', 'Na co chcesz zmienić', 'Gdzie stoi dom'] },
  { nr: 7, nazwa: 'Chcę okno w dachu', img: 'okna', poz: '72% 50%', w: .96, h: 452, r: 148, tynk: '#2b2a28', tusz: '#fff', opis: 'Montujemy okna razem z obróbką.', robimy: ['Okna dachowe', 'Obróbka wokół okna'], powiedz: ['Ile okien', 'Czym kryty jest dach', 'Czy poddasze jest wykończone'] },
  { nr: 9, nazwa: 'Rynny i blacharka', img: 'rynna-gora', poz: '30% 40%', w: 1.02, h: 372, r: 96, tynk: '#a4532f', tusz: '#fff', opis: 'Woda z dachu musi mieć gdzie spłynąć.', robimy: ['Rynny i rury spustowe', 'Obróbki krawędzi, kominów i ścian'], powiedz: ['Co jest zniszczone', 'Jak wysoki jest budynek'] },
]
const lista = (l) => `<ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul>`

wspolne(firma, { pasek: false })
$('[data-uslugi]').innerHTML = Object.values(uslugi).map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')
$('[data-ulica]').innerHTML = SPRAWY.map((s, i) => `<button type="button" class="dom" style="--w:${s.w};--h:${s.h}px;--r:${s.r}px;--tynk:${s.tynk};--napis:${s.tusz};--i:${i}" aria-pressed="false" aria-controls="sprawa">
  <span class="nr-domu" aria-hidden="true">${s.nr}</span><img src="${obraz(`zachara/${s.img}.webp`)}" alt="" width="600" height="600" style="object-position:${s.poz}"><b>${s.nazwa}</b></button>`).join('')

const domy = $$('.dom'), panel = $('[data-sprawa]')
function wybierz(n) {
  const s = SPRAWY[n]
  domy.forEach((d, i) => d.setAttribute('aria-pressed', i === n))
  panel.style.setProperty('--tynk', s.tynk); panel.style.setProperty('--napis', s.tusz)
  panel.innerHTML = `<div class="s-tytul"><h2>${s.nazwa}</h2><p>${s.opis}</p></div><div><h3>Co zrobimy</h3>${lista(s.robimy)}</div><div><h3>Powiedz przez telefon</h3>${lista(s.powiedz)}<a class="btn" href="${firma.cta.href}">${firma.telefon}</a></div>`
  typografia(panel)
}
domy.forEach((d, i) => d.addEventListener('click', () => { wybierz(i); if (matchMedia('(max-width: 900px)').matches) d.scrollIntoView({ block: 'nearest', inline: 'center' }) }))
wybierz(0)
menu(); powieksz(); typografia()
