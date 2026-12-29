import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { zabiegi, status } from '../../src/oferta.js'
import { rezerwacja } from '../../src/rezerwacja.js'

gsap.registerPlugin(ScrollTrigger)
const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]
const spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches

// ---- treść działa bez 3D ----
const rez = rezerwacja($('[data-rezerwacja]'))
const kolory = { rozmaryn: '#c9c452', olej: '#ffc23e', miod: '#ec7d10', nawilzanie: '#9be8d8', krem: '#fff3de', brwi: '#a8633f' }
let wybrany = zabiegi[0], scena3d = null

$('[data-lista]').innerHTML = zabiegi.map((z, i) => `
  <label style="--k:${kolory[z.id]}"><input type="radio" name="pokaz" value="${z.id}" ${i ? '' : 'checked'}><span class="n">${z.nazwa}</span><span class="c">${z.czas} min</span><span class="z">${z.cena} zł</span></label>`).join('')
$('[data-opis]').textContent = wybrany.opis
$('[data-lista]').addEventListener('change', (e) => {
  wybrany = zabiegi.find((z) => z.id === e.target.value)
  $('[data-opis]').textContent = wybrany.opis
  scena3d?.zmien(wybrany)
})
$('[data-umow]').addEventListener('click', () => {
  rez.wybierz(wybrany.id)
  $('.rez-in').scrollIntoView({ behavior: spokojnie ? 'auto' : 'smooth' })
})
// Linki do rezerwacji prowadzą od razu do formularza, nie do ujęcia wody nad nim
$$('a[href="#rezerwacja"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); $('.rez-in').scrollIntoView({ behavior: spokojnie ? 'auto' : 'smooth' }) }))

const st = status()
$('[data-status]').textContent = st.tekst
$('[data-status]').classList.toggle('otwarte', st.otwarte)

const burger = $('.burger'), nav = $('#nav'), top_ = $('.top')
const naglowek = () => top_.classList.toggle('pelny', nav.classList.contains('open') || scrollY > $('#gabinet').offsetTop - 80)
const menu = (o) => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Zamknij' : 'Menu'; document.documentElement.style.overflow = o ? 'hidden' : ''; naglowek() }
burger.addEventListener('click', () => menu(!nav.classList.contains('open')))
nav.addEventListener('click', () => menu(false))
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus() } })
addEventListener('scroll', naglowek, { passive: true })

// ---- wejścia tekstu ----
if (!spokojnie) {
  gsap.from('.hero-txt > *', { y: 24, opacity: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out' })
  $$('.krok > div').forEach((el) => gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top bottom', end: () => (matchMedia('(max-width: 860px), (max-aspect-ratio: 85/100)').matches ? 'top 85%' : 'top 65%'), scrub: 0.3 } }))
}

// ---- scena ----
async function start() {
  if (navigator.connection?.saveData) throw new Error('włączone oszczędzanie danych')
  const canvas = $('#scena')
  const { scena, ujecia } = await import('./scena.js')
  scena3d = await scena(canvas, { zabieg: wybrany, spokojnie })
  if (wybrany !== zabiegi[0]) scena3d.zmien(wybrany)
  $('.plan').classList.add('gotowe')

  // Każda sekcja z data-kadr ma swoje ujęcie, a scroll płynnie przechodzi między nimi
  let klatki = []
  const mierz = () => {
    const vh = innerHeight, max = document.documentElement.scrollHeight - vh
    klatki = []
    for (const el of $$('[data-kadr]')) {
      const y = el.getBoundingClientRect().top + scrollY, h = el.offsetHeight, u = ujecia[el.dataset.kadr]
      if (el.id === 'zabiegi') { klatki.push([y - vh * 0.1, u], [y + h - vh * 0.6, u]); continue }
      if (el.id === 'rezerwacja') { klatki.push([y - vh * 0.75, u]); continue }
      klatki.push([Math.min(max, Math.max(0, y + h / 2 - vh / 2)), u])
    }
  }
  const s = (x) => x * x * (3 - 2 * x)
  const przewin = () => {
    const y = scrollY
    let i = klatki.findIndex((k) => k[0] > y)
    if (i === -1) scena3d.kadr(klatki.at(-1)[1])
    else if (i === 0) scena3d.kadr(klatki[0][1])
    else {
      const [y0, a] = klatki[i - 1], [y1, b] = klatki[i], t = s((y - y0) / (y1 - y0 || 1))
      scena3d.kadr(Object.fromEntries(Object.keys(a).map((k) => [k, a[k] + (b[k] - a[k]) * t])))
    }
    // gdy scenę zasłania pełna sekcja, nie rysujemy
    const g = $('#gabinet').getBoundingClientRect(), r = $('.rez-in').getBoundingClientRect(), szeroki = innerWidth <= 860
    const zakryta = (g.top <= 0 && g.bottom >= innerHeight) || (szeroki && r.top <= 0) || $('#kontakt').getBoundingClientRect().top <= 0
    scena3d.aktywna(!zakryta && !document.hidden)
  }
  mierz(); przewin()
  addEventListener('scroll', przewin, { passive: true })
  document.addEventListener('visibilitychange', przewin)
  new ResizeObserver(() => { mierz(); przewin() }).observe(document.body)
  let sz = innerWidth
  addEventListener('resize', () => { if (innerWidth !== sz || matchMedia('(pointer: fine)').matches) { sz = innerWidth; scena3d.rozmiar() } mierz(); przewin() })

  if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', (e) => scena3d.kursor((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1), { passive: true })

  const ch = $('[data-chwyt]')
  let x = null
  ch.addEventListener('pointerdown', (e) => { x = e.clientX; ch.setPointerCapture(e.pointerId); scena3d.chwyc(true) })
  ch.addEventListener('pointermove', (e) => { if (x === null) return; scena3d.obroc(e.clientX - x); x = e.clientX })
  for (const ev of ['pointerup', 'pointercancel']) ch.addEventListener(ev, () => { x = null; scena3d.chwyc(false) })
  window.__scena = 'ok'
}
start().catch((e) => { console.warn('Scena 3D wyłączona, zostaje zdjęcie:', e.message); $('.plan').classList.add('statyczne') })
