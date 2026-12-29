import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi, etapy } from '../../src/firmy/greentar.js'
import { ogrod, KAMERA } from '../../src/firmy/greentar-ogrod.js'
import { rysownik } from '../../src/bryly.js'
import { petla } from '../../src/ruch.js'

const $ = (s) => document.querySelector(s)
$('[data-etapy]').innerHTML = etapy.map(([a, b], i) => `<li><button type="button" data-i="${i}">${a}</button><p>${bezSierot(b)}</p></li>`).join('')
$('[data-uslugi]').innerHTML = Object.values(uslugi).filter(([a]) => !/^(Projektowanie|Budowa) ogr/.test(a)).map(([a, b]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

const c = $('[data-ogrod]'), dalej = $('[data-dalej]'), punkty = [...document.querySelectorAll('[data-etapy] li')], waski = matchMedia('(max-width: 900px)'), spokojnie = matchMedia('(prefers-reduced-motion: reduce)')
const rysuj = rysownik(c, ogrod(), { zasieg: [7, 13] })
let krok = -1, etap = 99, // na wejściu widać gotowy ogród
   kat = KAMERA.obrot, celKat = kat
function idz(i) {
  krok = i; etap = spokojnie.matches ? i + 1 : i; rysuj?.zmien(ogrod(i))
  punkty.forEach((p, k) => { p.classList.toggle('teraz', k === i); p.firstChild.setAttribute('aria-current', k === i ? 'step' : 'false') })
  dalej.textContent = i < etapy.length - 1 ? 'Następny krok' : 'Od początku'; klatka(0, 0)
}
function klatka(t, dt) {
  if (!rysuj) return
  if (krok >= 0) etap = Math.min(krok + 1, etap + dt * .62); kat += (celKat - kat) * .06
  const p = c.clientWidth / c.clientHeight, w = waski.matches
  rysuj({ ...KAMERA, etap: krok === 4 && etap >= 5 ? 99 : etap, obrot: kat + Math.sin(t * .25) * .1, odleglosc: w ? 17 / Math.min(1, p * .82) : 19 / Math.min(1, p / 1.5), przesun: w ? [0, -.02] : [.37, -.04], ziemia: [.812, .902, .961], cien: [.8, .84, .9] })
}
c.addEventListener('pointermove', (e) => { celKat = KAMERA.obrot + (e.clientX / innerWidth - .5) * .9 })
$('[data-etapy]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) idz(+b.dataset.i) })
dalej.addEventListener('click', () => idz((krok + 1) % etapy.length))
petla($('[data-budowa]'), klatka, null); addEventListener('resize', () => klatka(0, 0))
if (!rysuj) c.outerHTML = `<img class="zastepczy" src="${import.meta.env.BASE_URL}img/greentar/ogrod.webp" alt="Model gotowego ogrodu">`
