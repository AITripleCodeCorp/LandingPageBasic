import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, masaze, inne } from '../../src/firmy/thai.js'

const $ = (s) => document.querySelector(s)
const TYTULY = ['', 'Delikatne, na odprężenie', 'Średnie, dla całego ciała', 'Mocne, na spięte mięśnie']
const ceny = (m) => `<p class="ceny">${m.ceny.map(([min, zl]) => `<span>${min}&nbsp;min <b>${zl}&nbsp;zł</b></span>`).join('')}</p>`
const wiersz = (m) => `<li><h3>${m.nazwa}</h3><p>${bezSierot(m.opis)}</p>${ceny(m)}</li>`
$('[data-inne]').innerHTML = inne.map(wiersz).join('')
wspolne(firma)

// Linie skóry uginają się pod dłonią: im mocniejszy masaż, tym głębiej
const N = 19, suwak = $('[data-sila]'), svg = $('[data-linie]')
svg.innerHTML = Array.from({ length: N }, () => '<path/>').join('')
const linie = [...svg.children]
let teraz = 0, cel = 50, strefa = 0, id = 0
function rysuj(v) {
  const x0 = 300 + v * 10, gleb = 50 + v * 3.3, szer = 330 - v * 1.7
  linie.forEach((p, i) => {
    const t = i / (N - 1), y = 70 + t * 520, d = gleb * (1 - t) ** 1.35
    let s = ''; for (let x = -20; x <= 1620; x += 20) { const g = Math.exp(-(((x - x0) / (szer * (1 + t * .5))) ** 2)), brzeg = Math.exp(-(((Math.abs(x - x0) - szer * 1.75) / (szer * .6)) ** 2)); s += `${s ? 'L' : 'M'}${x} ${(y + d * g - d * .2 * brzeg).toFixed(1)}` }
    p.setAttribute('d', s)
  })
}
function ruch() { teraz += (cel - teraz) * .16; rysuj(teraz); id = Math.abs(cel - teraz) > .1 ? requestAnimationFrame(ruch) : 0 }
function ustaw() {
  cel = +suwak.value
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) rysuj(teraz = cel); else if (!id) id = requestAnimationFrame(ruch)
  const nowa = cel < 34 ? 1 : cel < 67 ? 2 : 3
  document.body.style.setProperty('--mix', `${cel}%`)
  if (nowa === strefa) return
  strefa = nowa; suwak.setAttribute('aria-valuetext', TYTULY[strefa])
  $('[data-tytul]').textContent = TYTULY[strefa]; $('[data-masaze]').innerHTML = masaze.filter((m) => m.sila === strefa).map(wiersz).join('')
}
suwak.addEventListener('input', ustaw)
rysuj(teraz = 10); ustaw()
