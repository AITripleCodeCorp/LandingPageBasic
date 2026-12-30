import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, USLUGI, REALIZACJE, img, duze } from '../../src/remart/dane.js'

// Punkty: [nazwa, opis, x%, y%]. Miejsca są zmierzone na zdjęciach, po zmianie kadru trzeba je poprawić.
const ZDJ = [
  { n: 'calosc', nazwa: 'Złoty kamień', p: [
    ['Kamienna ściana', 'Jedna ściana w kamieniu, reszta w jasnym rysunku marmuru. Wnęki są podświetlone od góry.', 91, 44],
    ['Wanna wolnostojąca', 'Stoi z dala od ściany, więc przyłącza trzeba było przygotować w podłodze i w ścianie obok.', 80, 68],
    ['Półki we wnęce', 'Wnęka w ścianie wyłożona drewnem, każda półka ma swoje światło.', 58, 38],
    ['Umywalka i lustro', 'Kamienny blat na drewnianej szafce, lampy po obu stronach lustra.', 40, 52],
    ['Prysznic za szkłem', 'Przesuwne drzwi, a podłoga przechodzi do środka bez progu.', 13, 58],
    ['Fototapeta u góry', 'Górny pas ściany i lampy na różnych wysokościach.', 42, 15]] },
  { n: 'bursztyn-2', nazwa: 'Bursztynowa ściana', p: [
    ['Ozdobna ściana', 'Wzór przechodzi przez całą wysokość, od podłogi po sufit.', 72, 22],
    ['Linie światła', 'Dwie pionowe listwy w różnych długościach.', 74, 52],
    ['Blat i umywalka', 'Kamienny blat z umywalką nablatową i złotą baterią.', 52, 66],
    ['Okrągłe lustro', 'Lustro w cienkiej czarnej ramie na ozdobnej ścianie.', 51, 39],
    ['Czarny grzejnik', 'Grzejnik łazienkowy w kolorze ramy lustra i gniazdek.', 36, 41]] },
  { n: 'poddasze', nazwa: 'Pod skosem', p: [
    ['Linia światła', 'Biegnie po krawędzi skosu, schodzi na podłogę i odbija się w płytkach.', 76, 33],
    ['Drewniane lamele', 'Ściana za wanną docięta do kształtu dachu.', 66, 42],
    ['Wanna', 'Stoi w najwyższym miejscu, więc skos w niczym nie przeszkadza.', 63, 55],
    ['Podświetlone lustro', 'Duże okrągłe lustro nad szeroką szafką.', 10, 36],
    ['Płytki na podłodze', 'Duże płytki w kolorze betonu.', 62, 84]] },
]
let z = 0, k = -1
const pl = $('.plansza')
$('.ktore').innerHTML = ZDJ.map((d, i) => `<button type="button" data-z="${i}">${d.nazwa}</button>`).join('')
const punkt = (i) => {
  k = i === k ? -1 : i
  const p = ZDJ[z].p[k], d = $('.dymek')
  $$('[data-p]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.p === k))
  pl.classList.toggle('blisko', !!p); d.hidden = !p
  if (!p) { pl.style.transform = ''; return }
  // Przybliża tak, żeby punkt był na środku, ale zdjęcie nadal wypełniało okno
  const s = 2.1, ogr = (v) => Math.min(0, Math.max(1 - s, .45 - s * v / 100)) * 100
  pl.style.transform = `translate(${ogr(p[2])}%, ${ogr(p[3])}%) scale(${s})`
  d.innerHTML = `<h2>${p[0]}</h2><p>${p[1]}</p><button type="button" data-cale>Pokaż całe zdjęcie</button>`; typografia(d)
}
const zdjecie = (i) => {
  z = i; k = -1
  const d = ZDJ[z]
  $$('.ktore button').forEach((b, j) => b.setAttribute('aria-pressed', j === z))
  pl.style.transform = ''; pl.classList.remove('blisko'); $('.dymek').hidden = true
  pl.innerHTML = img(d.n, `Łazienka: ${d.nazwa}`, 'fetchpriority="high"') + d.p.map((p, j) => `<button type="button" class="punkt" data-p="${j}" aria-pressed="false" aria-label="${p[0]}" style="left:${p[2]}%;top:${p[3]}%"></button>`).join('')
  $('.lista').innerHTML = d.p.map((p, j) => `<li><button type="button" data-p="${j}" aria-pressed="false">${p[0]}</button></li>`).join('')
}
$('.start').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return
  if (b.dataset.z) zdjecie(+b.dataset.z); else if (b.dataset.p) punkt(+b.dataset.p); else if ('cale' in b.dataset) punkt(k)
})
zdjecie(0)
$('.uslugi ul').innerHTML = USLUGI.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')
$('.mur').innerHTML = REALIZACJE.flatMap((r) => r.foto).map(([n, p]) => duze(n, p)).join('')

wspolne(firma); menu(); powieksz(); typografia()
