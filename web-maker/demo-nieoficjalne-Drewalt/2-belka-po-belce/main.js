import { wspolne } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/drewalt.js'
import { altana } from '../../src/firmy/drewalt-bryly.js'
import { rysownik } from '../../src/bryly.js'

document.querySelector('[data-uslugi]').innerHTML = uslugi.map((u) => `<li>${u}</li>`).join('')
wspolne(firma)

const plotno = document.querySelector('[data-altana]'), kroki = [...document.querySelectorAll('[data-krok]')], waski = matchMedia('(max-width: 800px)')
const rysuj = rysownik(plotno, altana(), { zasieg: [5, 11] })
// Nagłówek pokazuje gotową altanę. Potem szybko się rozbiera i każdy krok dokłada jeden etap.
function etap(f) { return f < .45 ? 6.2 - (f / .45) * 6.2 : f < 1 ? ((f - .45) / .55) * 1 : f }
function klatka() {
  czeka = false
  const linia = innerHeight * (waski.matches ? .78 : .5), s = kroki.map((k) => { const r = k.getBoundingClientRect(); return r.top + r.height / 2 })
  s[0] = Math.max(s[0], kroki[0].getBoundingClientRect().top + innerHeight / 2)
  let f = 0; for (let i = 0; i < s.length - 1; i++) if (linia > s[i]) f = i + Math.min(1, (linia - s[i]) / (s[i + 1] - s[i]))
  const p = plotno.clientWidth / plotno.clientHeight
  rysuj({ etap: etap(f), obrot: -.45 + f * .3, nachylenie: .2 + Math.sin(f * 1.05) * .1, odleglosc: waski.matches ? 11.6 / Math.min(1, p) : 11.4, cel: [0, 1.75, 0], przesun: waski.matches ? [0, 0] : [.42, 0], ziemia: [.121, .27, .847], cien: [.66, .66, .72], otoczenie: [.7, .7, .74], blask: [.6, .55, .46] })
}
let czeka = false
const popros = () => { if (!czeka) { czeka = true; requestAnimationFrame(klatka) } }
if (rysuj) { addEventListener('scroll', popros, { passive: true }); addEventListener('resize', popros); popros() } else plotno.parentElement.innerHTML = `<img src="${import.meta.env.BASE_URL}img/drewalt/altana.webp" alt="Rysunek drewnianej altany" width="1440" height="1152">`
