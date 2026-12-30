import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, obraz, powieksz, typografia } from '../../src/strona.js'
import { firma, KONSTRUKCJE } from '../../src/firmy/drewalt.js'

const telefon = matchMedia('(max-width: 900px)').matches

/** Dokłada na zdjęcie n poziomych pasów. Z szablonem pas pokazuje swój kawałek drugiego zdjęcia, bez niego jest deską. */
function lamele(okno, n, szablon) {
  const w = document.createElement('span')
  w.className = 'lamele'; w.ariaHidden = 'true'; w.style.setProperty('--n', n)
  for (let i = 0; i < n; i++) {
    const pas = document.createElement('span')
    pas.style.setProperty('--i', i)
    if (szablon) pas.append(szablon.content.cloneNode(true))
    w.append(pas)
  }
  okno.append(w)
  return [...w.children]
}

// Start: dwa prawdziwe zdjęcia tej samej zabudowy, uchwyt otwiera kolejne pasy
const start = $('[data-start]'), uchwyt = $('.uchwyt'), suwak = $('input', uchwyt), N = telefon ? 12 : 18, ZAPAS = 9
const pasy = lamele(start, N, $('template', start))
const otworz = (v) => pasy.forEach((p, i) => {
  const o = bezRuchu.matches ? +(v >= 50) : Math.min(1, Math.max(0, (v / 100 * (N + ZAPAS) - i) / ZAPAS))
  p.style.setProperty('--o', o)
})
let ruszone = false
suwak.addEventListener('input', () => { ruszone = true; otworz(+suwak.value) })
uchwyt.hidden = false
if (bezRuchu.matches) otworz(100)
else {
  suwak.value = 0; otworz(0)
  const zdjecia = Promise.all($$('img', start).slice(0, 2).map((i) => i.decode().catch(() => {})))
  Promise.race([zdjecia, new Promise((r) => setTimeout(r, 2500))]).then(() => setTimeout(() => {
    const t0 = performance.now()
    const krok = (t) => { if (ruszone) return; const k = Math.min(1, (t - t0) / 1300); suwak.value = k * 100; otworz(k * 100); if (k < 1) requestAnimationFrame(krok) }
    requestAnimationFrame(krok)
  }, 700))
}

// Dalej: gładkie deski, każde zdjęcie otwiera się raz
if (!bezRuchu.matches) {
  const o = new IntersectionObserver((w) => w.forEach((e) => { if (e.isIntersecting) { o.unobserve(e.target); e.target.classList.add('otwarte') } }), { threshold: 0.3 })
  $$('[data-lamele]').forEach((z) => { lamele(z, telefon ? 8 : 10); o.observe(z) })
}

$('[data-listwy]').innerHTML = KONSTRUKCJE.map((k, i) => `<div class="listwa${i ? '' : ' rozsunieta'}"><h3><button type="button" aria-expanded="${!i}" aria-controls="k${i}">${k.nazwa}</button></h3><div id="k${i}"${i ? ' inert' : ''}><div><img src="${obraz(`drewalt/${k.img}.webp`)}" alt="${k.alt}" width="${k.w}" height="${k.h}" loading="lazy"><div><p>${k.opis}</p><a class="btn" href="${firma.cta.href}">Zapytaj</a></div></div></div></div>`).join('')
const listwy = $$('.listwa')
listwy.forEach((l) => $('button', l).addEventListener('click', () => {
  const otworzyc = !l.classList.contains('rozsunieta')
  listwy.forEach((x) => { const tak = x === l && otworzyc; x.classList.toggle('rozsunieta', tak); $('button', x).setAttribute('aria-expanded', tak); $('h3 + div', x).inert = !tak })
}))

wspolne(firma, { pasek: false })
menu(); powieksz(); typografia()
