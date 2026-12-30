import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, powieksz, typografia, wejscia } from '../../src/strona.js'
import { firma } from '../../src/firmy/zachara.js'

wspolne(firma, { pasek: false })
menu(); powieksz(); typografia(); wejscia('.zjazd')

const pasy = $$('.pasy button'), wybierz = (b) => pasy.forEach((p) => p.setAttribute('aria-pressed', p === b))
pasy.forEach((p) => { p.addEventListener('click', () => wybierz(p.getAttribute('aria-pressed') === 'true' ? null : p)); p.addEventListener('mouseenter', () => wybierz(p)) })
$('.pasy').addEventListener('mouseleave', () => wybierz(null))

// Kropla na pasku części i rura spustowa idą za przewijaniem
const czesci = $$('[data-czesc]'), pasek = $('.czesci'), linki = $$('a', pasek), kropla = $('i', pasek), rura = $('.rura'), poziomo = matchMedia('(max-width: 1100px)')
let teraz = -1, czeka = false
function klatka() {
  czeka = false
  const linia = scrollY + innerHeight * 0.45, gory = czesci.map((c) => c.getBoundingClientRect().top + scrollY)
  let i = 0; while (i < gory.length - 1 && linia >= gory[i + 1]) i++
  const koniec = scrollY + innerHeight >= document.documentElement.scrollHeight - 4
  if (koniec) i = gory.length - 1
  const f = i < gory.length - 1 && !bezRuchu.matches ? Math.min(1, Math.max(0, (linia - gory[i]) / (gory[i + 1] - gory[i]))) : 0
  const srodek = (a) => poziomo.matches ? a.offsetLeft : a.offsetTop + a.offsetHeight / 2
  const m = srodek(linki[i]) + (f ? (srodek(linki[i + 1]) - srodek(linki[i])) * f : 0)
  kropla.style.transform = poziomo.matches ? `translateX(${srodek(linki[i])}px)` : `translateY(${m}px)`
  if (i !== teraz) {
    teraz = i
    linki.forEach((a, n) => n === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
    if (poziomo.matches) pasek.scrollTo({ left: linki[i].offsetLeft - 60, behavior: bezRuchu.matches ? 'auto' : 'smooth' })
  }
  const r = rura.parentNode.getBoundingClientRect()
  rura.style.setProperty('--ile', bezRuchu.matches ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.72 - r.top) / r.height)))
}
const popros = () => { if (!czeka) { czeka = true; requestAnimationFrame(klatka) } }
addEventListener('scroll', popros, { passive: true }); addEventListener('resize', popros); addEventListener('load', popros); popros()
