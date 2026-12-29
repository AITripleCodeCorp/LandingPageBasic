import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi, obszary } from '../../src/firmy/tryba.js'

const $ = (s) => document.querySelector(s)
$('[data-ceny]').innerHTML = uslugi.map(([n, zl]) => `<div><dt>${n}</dt><dd>${zl}&nbsp;zł</dd></div>`).join('')
$('[data-odcinki]').innerHTML = obszary.map((o) => `<section class="odcinek" id="${o.id}"><p class="kregi">${o.kregi}</p><h2>${bezSierot(o.nazwa)}</h2><ul>${o.lista.map((t) => `<li>${bezSierot(t)}</li>`).join('')}</ul></section>`).join('')

// Kręgosłup z boku. Każdy krąg stoi na krzywej: szyja i lędźwie wygięte w przód, plecy w tył.
const KRZYWA = [[0, 126], [.13, 108], [.27, 122], [.46, 146], [.64, 128], [.82, 92], [1, 122], [1.2, 160]]
const linia = (t) => {
  const i = Math.max(1, KRZYWA.findIndex(([p]) => p >= t)), [a, xa] = KRZYWA[i - 1], [b, xb] = KRZYWA[i]
  return xa + (xb - xa) * (1 - Math.cos(Math.PI * Math.max(0, (t - a) / (b - a)))) / 2
}
const ODCINKI = [['szyja', 7, 21, 26], ['plecy', 12, 27, 34], ['ledzwie', 5, 37, 45]]
const WYS = 820
let y = 34
const grupy = ODCINKI.map(([id, ile, wys, szer], g) => {
  let kregi = ''
  for (let i = 0; i < ile; i++) {
    const w = szer + (i / ile) * 8, h = wys * 0.72, x = linia(y / WYS), kat = Math.atan2(linia((y + 10) / WYS) - linia((y - 10) / WYS), 20) * -57.3
    const wyrostek = g === 0 ? 20 + i * 3 : g === 1 ? 36 : 34, opad = g === 1 ? 20 : 5
    kregi += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${kat.toFixed(1)})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5"/><path d="M${w / 2 - 2} ${-h * .32}L${w / 2 + 12} ${-h * .3}L${w / 2 + wyrostek} ${opad - 4}Q${w / 2 + wyrostek + 6} ${opad + 4} ${w / 2 + wyrostek - 4} ${opad + 5}L${w / 2 + 6} ${h * .34}L${w / 2 - 2} ${h * .2}Z"/></g>`
    y += wys
  }
  y += 3
  return `<a href="#${id}" data-id="${id}" aria-label="${obszary[g].nazwa}, ${obszary[g].kregi}"><rect class="pole" x="40" y="${y - ile * wys - wys / 2 - 3}" width="190" height="${ile * wys}"/>${kregi}</a>`
})
const kx = linia(y / WYS)
grupy.push(`<a href="#krzyz" data-id="krzyz" aria-label="${obszary[3].nazwa}, ${obszary[3].kregi}"><rect class="pole" x="40" y="${y - 20}" width="190" height="170"/><path d="M${kx - 26} ${y - 14}L${kx + 30} ${y - 8}Q${kx + 62} ${y + 42} ${kx + 40} ${y + 92}L${kx + 26} ${y + 88}Q${kx + 26} ${y + 40} ${kx - 26} ${y - 14}Z"/><path d="M${kx + 25} ${y + 96}l13 3q-6 26-26 36l-5-7q14-12 18-32z"/></a>`)
$('[data-kregoslup]').innerHTML = `<svg viewBox="40 10 200 ${y + 140}">${grupy.join('')}</svg>`
wspolne(firma)

const odnosniki = document.querySelectorAll('[data-id]')
// Podświetla odcinek, którego opis jest teraz w środku okna
const io = new IntersectionObserver((w) => w.forEach((e) => odnosniki.forEach((a) => {
  if (a.dataset.id !== e.target.id) return
  a.classList.toggle('teraz', e.isIntersecting)
  a.setAttribute('aria-current', e.isIntersecting)
})), { rootMargin: '-50% 0px -49% 0px' })
document.querySelectorAll('.odcinek').forEach((s) => io.observe(s))
