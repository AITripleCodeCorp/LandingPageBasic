import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, powieksz, typografia } from '../../src/strona.js'
import { firma } from '../../src/firmy/zajac.js'

const USLUGI = [
  ['Politurowanie', 'gdy powierzchnia zmatowiała'], ['Woskowanie', 'gdy wolisz mat od połysku'], ['Zwalczanie owadów', 'gdy widać małe otwory albo pył'], ['Uzupełnianie ubytków', 'gdy coś się ukruszyło'],
  ['Fornirowanie', 'gdy okleina odchodzi'], ['Dorabianie elementów', 'gdy czegoś brakuje, także rzeźby'], ['Maszyny do szycia', 'gdy stoi po babci i niszczeje'], ['Małe meble na zamówienie', 'ramy luster, szafki, szkatułki'],
]
$('[data-uslugi]').innerHTML = USLUGI.map(([n, k], i) => `<tr><td>${i + 1}</td><th scope="row">${n}</th><td>${k}</td></tr>`).join('')
wspolne(firma, { pasek: false })
menu(); powieksz(); typografia()

// Znaczniki uszkodzeń i linie, które łączą je z opisami
const start = $('.start'), svg = $('.linie'), znaki = $$('.znacznik'), opisy = $$('.opisy li')
function linie() {
  const o = start.getBoundingClientRect(), prawa = $('.ogledziny').getBoundingClientRect().right - o.left
  svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`)
  svg.innerHTML = znaki.map((z, i) => {
    const a = z.getBoundingClientRect(), b = opisy[i].getBoundingClientRect(), x = prawa + [30, 14, 22][i]
    return `<path pathLength="1" d="M${a.right - o.left} ${a.top + a.height / 2 - o.top}H${x}V${b.top + b.height / 2 - o.top}H${b.left - o.left - 8}"/>`
  }).join('')
}
new ResizeObserver(linie).observe(start); document.fonts.ready.then(linie)
znaki.forEach((z, i) => z.addEventListener('click', () => {
  const wlacz = z.getAttribute('aria-pressed') !== 'true'
  znaki.forEach((y, j) => y.setAttribute('aria-pressed', wlacz && i === j)); opisy.forEach((y, j) => y.classList.toggle('teraz', wlacz && i === j)); [...svg.children].forEach((y, j) => y.classList.toggle('teraz', wlacz && i === j))
}))

// Przed i po: suwak albo przeciąganie po zdjęciu
const pole = $('[data-porownanie]'), suwak = $('#linia')
let ruszone = false
const ustaw = (v) => { suwak.value = v; pole.style.setProperty('--p', `${v}%`); suwak.setAttribute('aria-valuetext', `${Math.round(v)}% zdjęcia przed renowacją`) }
suwak.addEventListener('input', () => { ruszone = true; ustaw(+suwak.value) })
const zMyszy = (e) => { const r = pole.getBoundingClientRect(); ruszone = true; ustaw(Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100))) }
pole.addEventListener('pointerdown', (e) => { pole.setPointerCapture(e.pointerId); if (e.pointerType === 'mouse') zMyszy(e) })
pole.addEventListener('pointermove', (e) => { if (pole.hasPointerCapture(e.pointerId)) zMyszy(e) })
ustaw(50)
if (!bezRuchu.matches) {
  ustaw(70)
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return
    o.disconnect(); const t0 = performance.now()
    const krok = (t) => { if (ruszone) return; const k = Math.min(1, (t - t0) / 900); ustaw(70 - 20 * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(krok) }
    requestAnimationFrame(krok)
  }, { threshold: 0.45 }).observe(pole)
}

// Karta składa treść maila, nic nie wysyła
const karta = $('[data-karta]'), stan = $('[data-stan]')
const tresc = () => [['mebel', 'Co to za mebel'], ['dolega', 'Co mu dolega'], ['skad', 'Skąd go mam']].map(([k, n]) => [n, karta.elements[k].value.trim()]).filter(([, v]) => v).map(([n, v]) => `${n}: ${v}`).join('\n')
const mail = () => { $('[data-mail]').href = `${firma.profile[0][1]}?subject=${encodeURIComponent('Mebel do renowacji')}&body=${encodeURIComponent(`Dzień dobry,\n\n${tresc() || 'mam mebel do renowacji.'}\n`)}` }
karta.addEventListener('input', mail); mail()
karta.addEventListener('submit', (e) => { e.preventDefault(); $('[data-mail]').click() })
$('[data-kopiuj]').addEventListener('click', async () => {
  const t = tresc()
  if (!t) { stan.textContent = 'Najpierw wpisz coś w kartę.'; karta.elements.mebel.focus(); return }
  try { await navigator.clipboard.writeText(t); stan.textContent = 'Skopiowane. Wklej opis tam, gdzie chcesz.' } catch { stan.textContent = 'Nie udało się skopiować. Napisz maila albo zadzwoń.' }
})
