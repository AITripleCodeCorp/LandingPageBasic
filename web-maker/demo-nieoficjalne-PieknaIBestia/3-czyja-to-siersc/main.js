import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, obraz, typografia } from '../../src/strona.js'
import { booksy, firma, rozmiary } from '../../src/firmy/piekna.js'
import { ceny, od, pasek } from '../../src/firmy/piekna-strona.js'

ceny(); wspolne(firma); pasek()

// Cennik: pod każdą sierścią rozmiary z cenami Standard i Premium
$$('[data-lista]').forEach((e) => {
  const u = e.dataset.lista, w = rozmiary.flatMap((r) => r.zabiegi.filter((z) => z.nazwa === u).map((z) => [r.waga, z.ceny]))
  e.innerHTML = `<table><caption class="ukryte">${u}, ceny według wagi psa</caption><thead><tr><th scope="col">Pies</th><th scope="col">Standard</th><th scope="col">Premium</th></tr></thead><tbody>${w.map(([waga, c]) => `<tr><th scope="row">${waga}</th><td>${od(c[0])}</td><td>${c[1] ? od(c[1]) : 'zapytaj'}</td></tr>`).join('')}</tbody></table>`
})

// Start: kadr zaczyna na sierści (prawy dolny róg zdjęcia) i oddala się do całego zdjęcia
const scena = $('.scena'), kadr = $('.kadr'), okno = $('.okno'), foto = $('.foto'), pyt = $('.pyt'), moja = $('.moja')
if (document.documentElement.classList.contains('gra')) {
  const PROP = 1639 / 2048, telefon = matchMedia('(max-width: 900px)')
  const odcinek = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)))
  const widocznosc = (e, n) => { e.style.opacity = n; e.style.visibility = n ? 'visible' : 'hidden' }
  const koniec = () => scena.offsetTop + scena.offsetHeight - kadr.offsetHeight - parseFloat(getComputedStyle(kadr).top)
  let czeka = 0
  const rysuj = () => {
    czeka = 0
    const p = odcinek(scrollY, 0, koniec()), W = okno.clientWidth, H = okno.clientHeight, w0 = foto.offsetWidth
    const w1 = Math.min(H * PROP, telefon.matches ? W : W * 0.55), k = w1 / w0, s = k ** odcinek(p, 0, 0.7), e = 1 - (s - k) / (1 - k)
    const x = ((telefon.matches ? (W - w1) / 2 : 0) - (W - w0)) * e, y = (w0 - w1) / PROP * e
    foto.style.transform = `translate(${x}px, ${y}px) scale(${s})`
    kadr.style.setProperty('--w1', `${w1}px`)
    const a = odcinek(p, 0.02, 0.24), b = telefon.matches ? odcinek(p, 0.3, 0.55) : odcinek(p, 0.46, 0.78)
    widocznosc(pyt, 1 - a); pyt.style.transform = `translateY(${a * 40}px)`
    widocznosc(moja, b); moja.style.transform = `translateX(${(1 - b) * 60}px)`
  }
  addEventListener('scroll', () => { czeka ||= requestAnimationFrame(rysuj) }, { passive: true }); addEventListener('resize', rysuj); rysuj()
  $('[data-pokaz]').addEventListener('click', (e) => { e.preventDefault(); scrollTo({ top: koniec(), behavior: 'smooth' }) })
}

// Zgadywanka: widać tylko wycinek zdjęcia [lewo, góra, prawo, dół], dobra odpowiedź pokazuje całe
const PYTANIA = [
  { plik: 'kot-i-siersc', w: 1639, h: 2048, wycinek: [0, 0.38, 0.42, 0.683], dobra: 0, tekst: 'Zgadza się. I spokojnie sobie przy tym leży.', alt: 'Szary kot leży na stole obok kupki swojej sierści' },
  { plik: 'bernenczyk-i-siersc', w: 640, h: 640, wycinek: [0, 0.47, 0.41, 1], dobra: 1, tekst: 'Tak, to wszystko z jednego psa.', alt: 'Duży czarno-biały pies stoi obok kupki swojej sierści' },
  { plik: 'dlugowlosy-kot-i-siersc', w: 640, h: 640, wycinek: [0.13, 0.52, 0.64, 1], dobra: 2, tekst: 'Tak. Koty też do mnie przychodzą.', alt: 'Długowłosy kot siedzi nad kupką swojej sierści' },
]
const ZWIERZAKI = [['wybor-szary-kot', 'Szary kot', 500, 277], ['wybor-duzy-pies', 'Duży pies', 384, 307], ['wybor-dlugowlosy-kot', 'Długowłosy kot', 307, 245], ['wybor-maly-pies', 'Mały brązowy pies', 500, 400]]
const gra = $('[data-gra]')
gra.innerHTML = `<div class="plansza"><img alt=""></div>
  <div class="wybor"><p class="licznik"></p><div class="zwierzaki">${ZWIERZAKI.map(([k, n, w, h], i) => `<button type="button" data-z="${i}"><img src="${obraz(`piekna/${k}.webp`)}" alt="" width="${w}" height="${h}" loading="lazy"><span>${n}</span></button>`).join('')}</div>
  <p class="wynik" aria-live="polite"></p><div class="akcje"><button type="button" class="btn" data-dalej>Pokaż odpowiedź</button></div></div>`
const plansza = $('.plansza'), z = $('img', plansza), dalej = $('[data-dalej]'), wynik = $('.wynik'), guziki = $$('[data-z]')
let nr = 0, odkryte = false
const ustaw = (plynnie) => {
  const q = PYTANIA[nr], W = plansza.clientWidth, H = plansza.clientHeight, skala = Math.min(W / q.w, H / q.h), w = q.w * skala, h = q.h * skala, l = (W - w) / 2, t = (H - h) / 2
  z.style.cssText = `width: ${w}px; height: ${h}px; left: ${l}px; top: ${t}px; transition: ${plynnie && !bezRuchu.matches ? 'transform .7s cubic-bezier(.3, 0, .2, 1), clip-path .7s cubic-bezier(.3, 0, .2, 1)' : 'none'}`
  if (odkryte) { z.style.transform = 'none'; z.style.clipPath = 'inset(0)'; return }
  // Zdjęcia po 640 px powiększamy najwyżej do 420 px szerokości wycinka
  const [x0, y0, x1, y1] = q.wycinek, s = Math[q.w < 1000 ? 'min' : 'max']((q.w < 1000 ? Math.min(420, W) : W) / ((x1 - x0) * w), H / ((y1 - y0) * h))
  z.style.transform = `translate(${W / 2 - l - s * (x0 + x1) / 2 * w}px, ${H / 2 - t - s * (y0 + y1) / 2 * h}px) scale(${s})`
  z.style.clipPath = `inset(${y0 * 100}% ${(1 - x1) * 100}% ${(1 - y1) * 100}% ${x0 * 100}%)`
}
const pytanie = (n) => {
  nr = n; odkryte = false
  const q = PYTANIA[n]
  z.src = obraz(`piekna/${q.plik}.webp`); z.alt = 'Kupka wyczesanej sierści'
  $('.licznik').textContent = `Czyja to sierść? ${n + 1} z ${PYTANIA.length}`
  wynik.textContent = ''; dalej.textContent = 'Pokaż odpowiedź'
  guziki.forEach((g) => { g.disabled = false; g.className = '' }); ustaw(false)
}
const odkryj = (sam) => {
  const q = PYTANIA[nr], ostatnie = nr === PYTANIA.length - 1
  odkryte = true; z.alt = q.alt; ustaw(true)
  guziki.forEach((g, i) => { g.disabled = true; g.className = i === q.dobra ? 'dobry' : 'zly' })
  wynik.textContent = `${sam ? q.tekst : `${ZWIERZAKI[q.dobra][1]}. ${q.tekst.replace(/^(Zgadza się\. I s|Tak, t|Tak\. K)/, (x) => x.at(-1).toUpperCase())}`}`
  if (ostatnie) { wynik.insertAdjacentHTML('beforeend', ' <strong>Znasz już trzy. Czwarta może być Twojego pupila.</strong>'); if (!$('.gra-w .puls')) $('.wybor .akcje').insertAdjacentHTML('afterbegin', `<a class="btn puls" href="${booksy}" target="_blank" rel="noopener">Umów na Booksy</a>`) }
  dalej.textContent = ostatnie ? 'Jeszcze raz' : 'Następna'
  dalej.focus({ preventScroll: true }); typografia(gra)
}
guziki.forEach((g, i) => g.addEventListener('click', () => {
  if (i === PYTANIA[nr].dobra) return odkryj(true)
  g.className = 'zly'; wynik.textContent = ''; requestAnimationFrame(() => { wynik.textContent = 'To nie ta sierść, spróbuj jeszcze raz.' })
}))
dalej.addEventListener('click', () => { if (!odkryte) return odkryj(false); $('.gra-w .puls')?.remove(); pytanie((nr + 1) % PYTANIA.length) })
new ResizeObserver(() => ustaw(false)).observe(plansza)
pytanie(0)

menu(); typografia()
