import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi, marki } from '../../src/firmy/awin.js'
import { kuchnia } from '../../src/firmy/awin-kuchnia3d.js'
import { rysownik } from '../../src/bryly.js'
import { przewijanie, miedzy, gladko } from '../../src/ruch.js'

const $ = (s) => document.querySelector(s)
$('[data-uslugi]').innerHTML = Object.values(uslugi).map(([a, b]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
$('[data-marki]').textContent = marki.join(', ')
wspolne(firma)

const c = $('[data-kuchnia]'), napisy = [...document.querySelectorAll('[data-napis]')], rysuj = rysownik(c, kuchnia(0), { zasieg: [3.4, 6] })
const PROGI = [0, .13, .32, .62, .8] // od którego miejsca widać kolejny napis
let otw = 0, cel = 0, p = 0, id = 0
function klatka() {
  p += (cel - p) * .14; if (Math.abs(cel - p) < .0004) p = cel
  const o = gladko(miedzy(.82, .97, p)); if (rysuj && Math.abs(o - otw) > .002) rysuj.zmien(kuchnia(otw = o))
  const f = c.clientWidth / c.clientHeight, w = f < 1, etap = p < .15 ? 4.7 - miedzy(.03, .13, p) * 4.2 : .95 + miedzy(.2, .78, p) * 3.7 // na wejściu kuchnia jest gotowa, potem znika i składa się od nowa
  rysuj?.({ etap: etap >= 4.6 ? 99 : etap, obrot: -.5 + gladko(miedzy(.05, 1, p)) * 1, nachylenie: .2 + p * .08, odleglosc: w ? 6.6 / Math.min(1, f) : 8.6, cel: [0, 1.15, .3], przesun: w ? [0, 0] : [.38, -.02], slonce: [.4, .75, .75], kreska: .5, ziemia: [.94, .78, .604], cien: [.84, .8, .78] })
  id = p === cel ? 0 : requestAnimationFrame(klatka)
}
przewijanie($('[data-montaz]'), (v) => {
  cel = v; const nr = PROGI.filter((x) => v >= x).length - 1
  napisy.forEach((n, i) => n.classList.toggle('widac', i === nr))
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) p = cel
  if (!id) id = requestAnimationFrame(klatka)
})
