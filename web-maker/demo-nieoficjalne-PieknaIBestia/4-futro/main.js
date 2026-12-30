import { wspolne } from '../../src/firma.js'
import { $, $$, menu, typografia } from '../../src/strona.js'
import { firma, pakiety, rozmiary } from '../../src/firmy/piekna.js'
import { ceny } from '../../src/firmy/piekna-strona.js'
import { futro } from './futro.js'

const NAZWY = Object.keys(pakiety)
const cena = (zl) => zl ? `<i>od</i> ${zl}&nbsp;zł` : '<i>zapytaj</i>'

// Ceny pod słowami, zawsze z wielkością psa
$$('[data-ceny]').forEach((e) => {
  const wiersze = rozmiary.flatMap((r) => r.zabiegi.filter((z) => z.nazwa === e.dataset.ceny).map((z) => [r.waga, z.ceny]))
  e.innerHTML = `<table><thead><tr><th scope="col">Waga psa</th>${NAZWY.map((n) => `<th scope="col">${n}</th>`).join('')}</tr></thead><tbody>${wiersze.map(([w, c]) => `<tr><th scope="row">${w}</th>${NAZWY.map((_, i) => `<td>${cena(c[i])}</td>`).join('')}</tr>`).join('')}</tbody></table>`
})

// Cennik według wielkości, wybrana stoi na pasku futra
$('[data-cennik]').innerHTML = `
  <fieldset class="wielkosci"><legend class="skip">Waga psa</legend>${rozmiary.map((r, i) => `<label><input type="radio" name="waga" value="${i}"${i ? '' : ' checked'}><span><b>${r.waga}</b>${r.nazwa}</span></label>`).join('')}<canvas data-pas="pasek" aria-hidden="true"></canvas></fieldset>
  <div class="wynik"><div><div class="panel" aria-live="polite"></div><p class="uwaga">Cena końcowa zależy od stanu sierści.</p></div><div><h3>Koty</h3><ul class="ceny" data-koty></ul><dl>${NAZWY.map((n) => `<dt>${n}</dt><dd>${pakiety[n]}</dd>`).join('')}</dl></div></div>`
const wielkosci = $('.wielkosci')
const pokaz = (i) => {
  const r = rozmiary[i]
  $('.panel').innerHTML = `<p>${r.nazwa} pies, ${r.waga}. Na przykład ${r.rasy}.</p><table><thead><tr><th scope="col">Usługa</th>${NAZWY.map((n) => `<th scope="col">${n}</th>`).join('')}</tr></thead><tbody>${r.zabiegi.map((z) => `<tr><th scope="row">${z.nazwa}</th>${NAZWY.map((_, k) => `<td>${cena(z.ceny[k])}${z.czas[k] ? `<small>${z.czas[k]}</small>` : ''}</td>`).join('')}</tr>`).join('')}</tbody></table>`
  typografia($('.panel')); stan()
}
const stan = () => {
  const l = $$('label', wielkosci), w = l[+$(':checked', wielkosci).value], sz = l[0].offsetWidth
  wielkosci.style.setProperty('--n', sz ? Math.round((w.offsetLeft - l[0].offsetLeft) / sz) : 0); wielkosci.style.setProperty('--w', wielkosci.offsetHeight - w.offsetTop - w.offsetHeight)
}
$$('[name=waga]').forEach((r) => r.addEventListener('change', () => pokaz(+r.value)))
pokaz(0); new ResizeObserver(stan).observe(wielkosci)

// Umaszczenia: nasada, środek, koniec. „b” to drugi odcień w łatach, „pod” to podszerstek.
const BARWY = {
  czesanie: { a: ['#4a2614', '#b8672f', '#f2c592'], b: ['#5e3a22', '#d9a066', '#fff0d8'], pod: ['#4a2614', '#f2c592'], cien: '#0b1b45', pion: 1.1, lata: -0.25 },
  strzyzenie: { a: ['#8f96a8', '#e3e7f0', '#ffffff'], b: ['#8a8d9b', '#d3d7e2', '#f6f7fb'], pod: ['#8f96a8', '#ffffff'], cien: '#4a170a', pion: 0.4, lata: 0 },
  trymowanie: { a: ['#15100e', '#5a3a26', '#c9a27a'], b: ['#120e0d', '#35241b', '#8a6a50'], pod: ['#6d4a30', '#e6c49a'], cien: '#6d5a40', pion: -0.7, lata: -0.05 },
  wyczesywanie: { a: ['#4a3d39', '#8a7a73', '#d6cbc5'], b: ['#33292a', '#665853', '#b8aaa3'], pod: ['#a99d95', '#f7f1ea'], cien: '#000000', pion: -0.8, lata: 0 },
  suszenie: { a: ['#3f2a25', '#7a4a36', '#c08a66'], b: ['#3f2a25', '#8a5840', '#d3a07c'], pod: ['#3f2a25', '#c08a66'], cien: '#23424f', pion: 0.3, lata: 0 },
}
const SIERSC = {
  ruda: BARWY.czesanie,
  biała: { ...BARWY.strzyzenie, cien: '#0b1b45' },
  podpalana: { ...BARWY.czesanie, a: ['#0d0b0c', '#2b2524', '#6b5f5a'], b: ['#3d1f10', '#a45a28', '#e0a468'], pion: 2.2, lata: -0.42 },
  szara: { ...BARWY.czesanie, a: ['#33373f', '#878d97', '#dfe3e8'], b: ['#4a4e57', '#b3b8c0', '#ffffff'], pion: 0.8, lata: -0.1 },
  kasztanowa: { ...BARWY.czesanie, a: ['#24100a', '#6e2f1c', '#b9714b'], b: ['#33160d', '#8a4027', '#d08f66'], pion: 0.5, lata: -0.1 },
}
const PION = { czesanie: 2.65, strzyzenie: 1.6, trymowanie: 1.7, wyczesywanie: 1.7, suszenie: 1.7 }
const waski = (W) => W <= 700, telefon = innerWidth <= 700

const napis = (c) => {
  const tryb = c.dataset.futro, start = tryb === 'czesanie', moje = 'moje' in c.dataset
  return {
    tryb, barwy: BARWY[tryb], linie: (W) => (waski(W) && c.dataset.tel || c.dataset.linie).split('|'), wyrosnij: start, zapros: start && !moje ? 0.33 : 0,
    pion: (W) => waski(W) ? moje ? c.dataset.linie.length > 7 ? 2.3 : 1.5 : PION[tryb] : 1, margines: (W) => waski(W) ? 42 : W * (start ? 0.09 : 0.075), interlinia: start || telefon ? 0.94 : 0.98, wypelnij: start ? 0.97 : 0.94, najwiecej: moje ? 330 : undefined,
    gora: start ? undefined : (W) => waski(W) ? 26 : W * 0.022 + 14,
    // Na telefonie włos jest krótszy i cieńszy, a krótkie „mnie” ma szersze litery i większe odstępy
    odstep: (W, i) => !waski(W) ? 0.09 : start && !moje ? i ? 0.17 : 0.12 : 0.1, szerz: (W, i) => waski(W) && start && !moje && i ? 1.26 : 1, wlos: (W) => waski(W) ? start ? 0.86 : 0.95 : 1, cienkosc: (W) => waski(W) ? 0.72 : 1, kepki: (W) => waski(W) ? 0.5 : 1,
    budzet: telefon ? 46000 : start ? 120000 : 90000,
  }
}
const fala = (c, W, H, y, a) => { c.beginPath(); c.moveTo(0, H + 40); for (let x = 0; x <= W + 8; x += 8) c.lineTo(x, y + a * Math.sin(x / W * 5.2 + 0.7) + a * 0.45 * Math.sin(x / W * 12.4)); c.lineTo(W + 8, H + 40); c.fill() }
const PASY = {
  // Grzbiet dużego psa w kontakcie i wąski pasek pod wybraną wielkością
  grzbiet: { tryb: 'czesanie', barwy: { ...BARWY.strzyzenie, pion: 0.2 }, kier: [0.42, 0.1], poducha: 0.5, budzet: telefon ? 16000 : 80000, ksztalt: (c, W, H) => { if (c) fala(c, W, H, H * 0.44, H * 0.05); return waski(W) ? 150 : 270 } },
  pasek: { tryb: 'czesanie', barwy: { ...BARWY.czesanie, cien: '#f4eee4', pion: 0.3 }, kier: [0.3, 0.05], poducha: 0.07, budzet: 9000, ksztalt: (c, W, H) => { if (c) { c.beginPath(); c.roundRect(4, H - 23, W - 12, 13, 6); c.fill() } return 62 } },
}

const futra = new Map()
function posadz(c) {
  const f = futro(c, c.dataset.pas ? PASY[c.dataset.pas] : napis(c)), s = c.closest('section')
  if (!f) { s.classList.add('bez-futra'); return }
  futra.set(c, f)
  if (c.dataset.pas) return
  $('[data-cale]', s)?.addEventListener('click', () => f.cale())
  $('[data-odnow]', s)?.addEventListener('click', () => f.odnow())
  $$('[data-dl]', s).forEach((b) => b.addEventListener('click', () => f.dlugosc(+b.dataset.dl)))
}

// Imię pupila. Zostają tylko litery, które ma font Titan One.
const pole = $('[data-imie]'), moje = $('[data-moje]')
$('[data-siersc]').innerHTML = Object.entries(SIERSC).map(([n, b], i) => `<label><input type="radio" name="siersc" value="${n}"${i ? '' : ' checked'}><i style="--k1:${b.a[1]};--k2:${b.b[1]}"></i><span>${n}</span></label>`).join('')
let zegar = 0
const imie = () => {
  const t = [...pole.value.normalize('NFC')].filter((z) => /[a-z0-9ąćęłńóśźżáäéëíöüß .-]/i.test(z)).join('').trim() || 'Bestia', n = t[0].toUpperCase() + t.slice(1)
  if (n === moje.dataset.linie) return
  moje.dataset.linie = $('[data-napis]').textContent = n; futra.get(moje)?.zmien({})
}
pole.addEventListener('input', () => { clearTimeout(zegar); zegar = setTimeout(imie, 180) })
$$('[name=siersc]').forEach((r) => r.addEventListener('change', () => { $('[data-napis]').style.color = SIERSC[r.value].a[1]; futra.get(moje)?.zmien({ barwy: SIERSC[r.value] }) }))

// Futro rośnie dopiero, gdy słowo zbliża się do ekranu
document.fonts.load("400 100px 'Titan One'", 'Uczesz żń').catch(() => {}).then(() => {
  const o = new IntersectionObserver((w) => w.forEach((x) => { if (x.isIntersecting) { o.unobserve(x.target); posadz(x.target) } }), { rootMargin: '700px' })
  $$('canvas').forEach((c) => o.observe(c))
})

// Cienki okrąg wielkości narzędzia
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  const k = document.createElement('span'); k.className = 'kolko'; document.body.append(k)
  addEventListener('pointermove', (e) => {
    const r = e.pointerType === 'mouse' && !e.target.closest?.('[data-pas=pasek]') && futra.get(e.target)?.stan.promien
    k.style.opacity = r ? 0.7 : 0
    if (r) { k.style.width = k.style.height = `${r * 2}px`; k.style.transform = `translate(${e.clientX - r}px, ${e.clientY - r}px)` }
  }, { passive: true })
}

// Nagłówek ma kolor sekcji, która jest pod nim
const gora = $('.gora'), TLA = ['granat', 'ceglany', 'krem', 'grafit', 'blekit']
let linia
const pilnuj = () => {
  linia?.disconnect(); const y = gora.offsetHeight + 2
  linia = new IntersectionObserver((w) => w.forEach((x) => { if (x.isIntersecting) { gora.classList.remove(...TLA); gora.classList.add(x.target.dataset.tlo) } }), { rootMargin: `-${y}px 0px -${Math.max(0, innerHeight - y - 1)}px 0px` })
  $$('[data-tlo]').forEach((s) => linia.observe(s))
}
pilnuj(); addEventListener('resize', pilnuj)

ceny(); wspolne(firma, { pasek: false })
menu(); typografia()
