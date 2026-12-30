import { kopiuj, wspolne } from '../../src/firma.js'
import { $, $$, menu, obraz, typografia, wejscia } from '../../src/strona.js'
import { firma, KROKI, RZECZY } from '../../src/firmy/meblarnia.js'

const zdjecie = (k, lazy = true) => { const [, alt, w, h] = RZECZY[k]; return `<img src="${obraz(`meblarnia/${k}.webp`)}" alt="${alt}" width="${w}" height="${h}" draggable="false"${lazy ? ' loading="lazy"' : ''}>` }
$$('[data-odbitki]').forEach((r) => {
  const przypinki = 'przypinki' in r.dataset
  r.innerHTML = r.dataset.odbitki.split(' ').map((k, i) => `<figure class="odbitka o-${k}" style="--i:${i}"><div>${zdjecie(k, !r.closest('.start'))}</div>${przypinki ? `<figcaption>${RZECZY[k][0]}<button type="button" data-przypnij="${k}" aria-pressed="false"><i aria-hidden="true"></i><span>Przypnij</span></button></figcaption>` : ''}</figure>`).join('')
})
$('[data-kroki]').innerHTML = KROKI.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')

// Odbitki na starcie można przesuwać po tablicy. To tylko zabawa, treść od tego nie zależy.
const tablica = $('[data-tablica]'), duzy = matchMedia('(min-width: 901px)')
let wierzch = 1
$$('.odbitka', tablica).forEach((o) => {
  let x = 0, y = 0, start = null
  o.addEventListener('pointerdown', (e) => {
    if (!duzy.matches || e.button) return
    const t = tablica.getBoundingClientRect(), r = o.getBoundingClientRect()
    start = { px: e.clientX - x, py: e.clientY - y, lewo: t.left - r.left + x - r.width / 2, prawo: t.right - r.right + x + r.width / 2, gora: t.top - r.top + y, dol: t.bottom - r.bottom + y }
    o.setPointerCapture(e.pointerId); o.style.zIndex = ++wierzch; o.classList.add('w-rece')
  })
  o.addEventListener('pointermove', (e) => {
    if (!start) return
    x = Math.min(start.prawo, Math.max(start.lewo, e.clientX - start.px)); y = Math.min(start.dol, Math.max(start.gora, e.clientY - start.py))
    o.style.translate = `${x}px ${y}px`
  })
  const pusc = () => { start = null; o.classList.remove('w-rece') }
  o.addEventListener('pointerup', pusc); o.addEventListener('pointercancel', pusc)
})

// Twoja tablica: lista przypiętych zdjęć, zapisana tylko w tej przeglądarce
const KLUCZ = 'meblarnia-tablica', zdanie = $('[data-zdanie]'), PUSTA = zdanie.textContent, kopia = $('[data-kopiuj]')
let wybrane = []
try { wybrane = JSON.parse(localStorage.getItem(KLUCZ) || '[]').filter((k) => $(`[data-przypnij="${k}"]`)) } catch { wybrane = [] }
const pokaz = () => {
  $$('[data-przypnij]').forEach((b) => { const tak = wybrane.includes(b.dataset.przypnij); b.setAttribute('aria-pressed', tak); b.setAttribute('aria-label', `Przypnij: ${RZECZY[b.dataset.przypnij][0]}`); $('span', b).textContent = tak ? 'Przypięte' : 'Przypnij' })
  $('[data-wybrane]').innerHTML = wybrane.map((k) => `<li class="odbitka"><div>${zdjecie(k)}</div>${RZECZY[k][0]}</li>`).join('')
  zdanie.textContent = wybrane.length ? `Podoba mi się: ${wybrane.map((k) => RZECZY[k][0].toLowerCase()).join(', ')}.` : PUSTA
  kopia.hidden = !wybrane.length
  try { localStorage.setItem(KLUCZ, JSON.stringify(wybrane)) } catch { /* bez zapisu też działa */ }
}
$$('[data-przypnij]').forEach((b) => b.addEventListener('click', () => { const k = b.dataset.przypnij; wybrane = wybrane.includes(k) ? wybrane.filter((x) => x !== k) : [...wybrane, k]; pokaz() }))
kopia.addEventListener('click', () => kopiuj(kopia, zdanie.textContent.replace(/\u00a0/g, ' ')))

wspolne({ ...firma, telefon: null }, { pasek: false })
pokaz(); menu(); wejscia('.odbitka', 0.1); typografia()
