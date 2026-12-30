import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, obraz, typografia } from '../../src/strona.js'
import { firma, pakiety, rozmiary } from '../../src/firmy/piekna.js'
import { ceny, pasek } from '../../src/firmy/piekna-strona.js'
import { kapiel } from './kapiel.js'

const NAZWY = Object.keys(pakiety), cena = (zl) => zl ? `<i>od</i> ${zl}&nbsp;zł` : '<i>zapytaj</i>', telefon = () => innerWidth <= 700
const plik = (n) => obraz(`piekna/${n}.webp`)
const wczytaj = async (n) => { const i = new Image(); i.src = plik(n); await i.decode(); return i }
const gdyBlisko = (e, f) => { const o = new IntersectionObserver((w) => { if (w.some((x) => x.isIntersecting)) { o.disconnect(); f() } }, { rootMargin: '600px' }); o.observe(e) }
const sceny = new Map()

// Ceny przy usługach, zawsze z wielkością psa
$$('[data-ceny]').forEach((e) => {
  const w = rozmiary.flatMap((r) => r.zabiegi.filter((z) => z.nazwa === e.dataset.ceny).map((z) => [r.waga, z.ceny]))
  e.innerHTML = `<table><thead><tr><th scope="col">Waga psa</th>${NAZWY.map((n) => `<th scope="col">${n}</th>`).join('')}</tr></thead><tbody>${w.map(([waga, c]) => `<tr><th scope="row">${waga}</th>${NAZWY.map((_, i) => `<td>${cena(c[i])}</td>`).join('')}</tr>`).join('')}</tbody></table>`
})
$('[data-cennik]').innerHTML = `
  <fieldset class="wielkosci"><legend class="skip">Waga psa</legend>${rozmiary.map((r, i) => `<label><input type="radio" name="waga" value="${i}"${i ? '' : ' checked'}><b>${r.waga}</b></label>`).join('')}</fieldset>
  <div class="tabela"><div class="panel" aria-live="polite"></div><p class="uwaga">Cena końcowa zależy od stanu sierści.</p><div class="wisza" aria-hidden="true">${[13, 9, 16, 11, 8, 14, 10, 17, 9, 12, 15, 8].map((s, i) => `<i style="--s:${s}px;--t:${11 + i * 5 % 9}s;--d:-${i * 3.7 % 13}s"></i>`).join('')}</div></div>
  <div class="reszta"><div><h3>Koty</h3><ul class="ceny" data-koty></ul></div><dl>${NAZWY.map((n) => `<dt>${n}</dt><dd>${pakiety[n]}</dd>`).join('')}</dl></div>`
const pokaz = (i) => {
  const r = rozmiary[i]
  $('.panel').innerHTML = `<p>${r.nazwa} pies, ${r.waga}. Na przykład ${r.rasy}.</p><table><thead><tr><th scope="col">Usługa</th>${NAZWY.map((n) => `<th scope="col">${n}</th>`).join('')}<th scope="col">Czas</th></tr></thead><tbody>${r.zabiegi.map((z) => `<tr><th scope="row">${z.nazwa}</th>${NAZWY.map((_, k) => `<td>${cena(z.ceny[k])}</td>`).join('')}<td>${z.czas.map((c) => `<span class="razem">${c}</span>`).join(' lub ')}</td></tr>`).join('')}</tbody></table>`
  typografia($('.panel'))
}
$$('[name=waga]').forEach((r) => r.addEventListener('change', () => pokaz(+r.value)))
pokaz(0)

// Start: kąpiel, suszenie, czesanie
const start = $('.start'), dymek = $('[data-dymek]'), krokiE = $('.kroki'), woda = $('.woda')
const SLOWA = { kapiel: ['Spłucz mnie', 'Spłucz za mnie'], suszenie: ['Teraz wysusz', 'Wysusz za mnie'], czesanie: ['I jeszcze szczotka', 'Wyczesz za mnie'], koniec: ['Gotowe. Tak wychodzi ode mnie.', 'Jeszcze raz'] }
const uklad = (W, H) => telefon() ? { woda: woda.offsetTop, rama: woda.offsetTop + 4, zoom: [1, 1.36, 1], pozycje: [null, [0.2, 0.7], [1, 0.6]] } : { woda: H - 196, rama: H, pozycje: [null, [0.5, 0.61], [0.5, 0.52]] }
const bezZabawy = () => document.documentElement.classList.add('bez')
async function kapanie() {
  // Zdjęcie z wanny stoi w tym samym miejscu, w którym za chwilę pojawi się piana
  const W = start.clientWidth, u = uklad(W, start.clientHeight), s = Math.max(W / 1640, u.rama / 2048) * (u.zoom?.[1] ?? 1)
  start.style.background = `#bfe6e1 url(${plik('wanna')}) ${(W - 1640 * s) * u.pozycje[1][0]}px ${(u.rama - 2048 * s) * u.pozycje[1][1]}px / ${1640 * s}px auto no-repeat`
  const zdjecia = [null, ...await Promise.all(['wanna', 'po-czesaniu'].map(wczytaj))]
  await document.fonts.ready
  let krok = ''
  const ustawKroki = () => { krokiE.style.top = telefon() ? `${woda.offsetTop - 62}px` : '' }
  const k = kapiel($('[data-start]'), { zdjecia, uklad, krok(n) {
    krok = n; const [z, a] = SLOWA[n], tel = telefon(), y = uklad(start.clientWidth, start.clientHeight).woda, obok = n === 'kapiel' && !tel
    dymek.textContent = $('[data-stan]').textContent = z; dymek.classList.remove('nie'); $('[data-auto]').textContent = a; ustawKroki()
    dymek.style.left = obok ? '72%' : tel ? '12px' : 'var(--bok)'; dymek.style.top = `${obok ? y * 0.72 : y - (tel ? 114 : 150)}px`
    $$('[data-k]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === n || n === 'koniec' && b.dataset.k === 'czesanie'))
  }, ruch(x, y, w) { if (w && krok !== 'koniec') dymek.classList.add('nie') } })
  if (!k) { start.style.background = ''; bezZabawy(); return false }
  sceny.set($('[data-start]'), k); requestAnimationFrame(() => $('[data-start]').classList.add('jest'))
  $$('[data-k]').forEach((b) => b.addEventListener('click', () => k.idz(b.dataset.k)))
  $('[data-auto]').addEventListener('click', () => { if (krok === 'koniec') k.idz('kapiel'); else { dymek.classList.add('nie'); k.zaMnie() } })
  return true
}

// Usługi: wybrany wiersz jest otwarty, a szybę zmywa fala piany
const FOTKI = ['bialy-pies-z-kokardka', 'foksterier', 'samojed-przy-oknie', 'dlugowlosy-kot-i-siersc']
const OPISY = ['Biały pies z kokardką', 'Szorstkowłosy pies stoi na stole', 'Duży biały pies siedzi przy szklanych drzwiach', 'Długowłosy kot siedzi na stole nad kupką wyczesanej sierści']
const guziki = $$('.lista h3 button'), szyba = $('[data-szyba]')
let wybrana = 0
const wybierz = (n) => {
  wybrana = n; guziki.forEach((b, i) => { b.setAttribute('aria-expanded', i === n); document.getElementById(b.getAttribute('aria-controls')).hidden = i !== n })
  const z = $('img', szyba), s = sceny.get($('canvas', szyba)); z.alt = OPISY[n]; z.src = plik(FOTKI[n]); s?.pokaz(n)
}
guziki.forEach((b, i) => b.addEventListener('click', () => wybierz(i))); wybierz(0)

const zasiej = (gdzie, opcje) => { const c = $('canvas', gdzie), k = kapiel(c, opcje); if (k) { sceny.set(c, k); $('button', gdzie)?.addEventListener('click', () => k.zaMnie()) } else c.remove(); return k }
const fala = (x) => (Math.sin(x * 0.011) + Math.sin(x * 0.027 + 1) + Math.sin(x * 0.0051 + 2) + 3) / 6
const BRZEGI = {
  start: () => ({ barwy: ['#bfe6e1', '#ffffff'], linia: 4, gora: () => 20, dol: (x) => (telefon() ? 14 : 22) + (telefon() ? 112 : 165) * fala(x) ** 2.4 }),
  kontakt: () => ({ barwy: ['#ffffff', '#bfe6e1'], linia: telefon() ? 84 : 124, gora: (x) => (telefon() ? 10 : 16) + (telefon() ? 30 : 48) * fala(x * 1.3 + 400), dol: (x) => (telefon() ? 12 : 16) + (telefon() ? 42 : 72) * fala(x + 900) ** 2 }),
}
function reszta() {
  $$('[data-brzeg]').forEach((c) => gdyBlisko(c, () => { const k = kapiel(c, { scena: 'brzeg', ...BRZEGI[c.dataset.brzeg]() }); if (k) sceny.set(c, k) }))
  gdyBlisko(szyba, async () => { const zdjecia = await Promise.all(FOTKI.map(wczytaj)), k = zasiej(szyba, { scena: 'szyba', zdjecia, pozycje: [[0.5, 0.5], [0.5, 0.5], [0.4, 0.5], [0.55, 0.5]] }); if (wybrana) k?.pokaz(wybrana) })
  gdyBlisko($('[data-para]'), async () => zasiej($('[data-para]'), { scena: 'para', zdjecia: [await wczytaj('husky-i-siersc')], pozycje: [[0.5, 0.2]] }))
  gdyBlisko($('[data-krople]'), async () => zasiej($('[data-krople]'), { scena: 'krople', zdjecia: [await wczytaj('bialy-pies-po')] }))
}
if (bezRuchu.matches) bezZabawy()
else {
  kapanie().then((jest) => { if (jest) reszta() }, bezZabawy)
  // Cienki okrąg wielkości strumienia
  if (matchMedia('(hover: hover)').matches) {
    const k = document.createElement('span'); k.className = 'kolko'; document.body.append(k)
    addEventListener('pointermove', (e) => { const r = e.pointerType === 'mouse' && !e.target.closest?.('.szyba') && sceny.get(e.target)?.stan.promien; k.style.opacity = r ? 0.8 : 0; if (r) { k.style.width = k.style.height = `${r * 2}px`; k.style.transform = `translate(${e.clientX - r}px, ${e.clientY - r}px)` } }, { passive: true })
  }
}

// Bańki szczeniaka: [słowo, x %, y %, wielkość, ruch]
const kroki = $$('.kroki-sz li'), banki = $('[data-banki]')
;[['woda', 17, 21, 132], ['suszarka', 80, 16, 146], ['szczotka', 88, 62, 124], ['obcinaczka', 54, 89, 150], ['przysmak', 13, 71, 138]].forEach(([n, x, y, s], i) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'banka'; b.innerHTML = `<span>${n}</span>`
  b.style.cssText = `left:${x}%;top:${y}%;--s:${telefon() ? Math.round(s * 0.7) : s}px;--t:${6 + i * 1.3}s;--d:-${i * 2}s;--x:${i % 2 ? 8 : -7}px;--y:${i % 3 ? -12 : 10}px`
  b.addEventListener('click', () => {
    if (b.classList.contains('pekla')) return
    kroki.forEach((k, j) => k.classList.toggle('on', j === i)); if (bezRuchu.matches) return
    b.classList.add('pekla'); setTimeout(() => { b.classList.remove('pekla'); b.classList.add('rosnie'); setTimeout(() => b.classList.remove('rosnie'), 500) }, 6000)
  })
  banki.append(b)
})

ceny(); wspolne(firma); pasek()
menu(); typografia()
