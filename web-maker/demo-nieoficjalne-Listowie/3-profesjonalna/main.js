import { zabiegi, najblizszy, kiedy, hhmm, status } from '../../src/oferta.js'
import { rezerwacja } from '../../src/rezerwacja.js'

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]

// Rezerwacja
const rez = rezerwacja($('[data-rezerwacja]'))
const doRezerwacji = () => $('#rezerwacja').scrollIntoView({ behavior: 'smooth' })

const n = najblizszy(60)
if (n) {
  $('[data-termin-kiedy]').textContent = `${kiedy(n.d)} o ${hhmm(n.t)}`
  $('[data-termin]').addEventListener('click', () => { rez.wybierz('rozmaryn', n); doRezerwacji() })
} else $('[data-termin]').hidden = true

// Lista zabiegów ze zdjęciem, które zmienia się razem z wierszem
$('[data-foto]').innerHTML = zabiegi.map((z, i) => `<img src="${import.meta.env.BASE_URL}img/${z.img}-1800.webp" alt="" width="1800" height="1200" loading="lazy" data-z="${z.id}" class="${i ? '' : 'on'}">`).join('')
$('[data-lista]').innerHTML = zabiegi.map((z) => `
  <li data-g="${z.grupa}" data-z="${z.id}">
    <img src="${import.meta.env.BASE_URL}img/${z.img}-800.webp" alt="${z.alt}" width="800" height="533" loading="lazy">
    <div class="z-txt"><h3>${z.nazwa}</h3><p>${z.opis}</p></div>
    <span class="z-czas">${z.czas} min</span><span class="z-cena">${z.cena} zł</span>
    <button type="button" class="btn-w" data-wybierz="${z.id}" aria-label="Umów: ${z.nazwa}">Umów</button>
  </li>`).join('')

const pokaz = (id) => {
  $$('[data-foto] img').forEach((i) => i.classList.toggle('on', i.dataset.z === id))
  $$('[data-lista] li').forEach((l) => l.classList.toggle('on', l.dataset.z === id))
}
pokaz(zabiegi[0].id)
for (const ev of ['pointerover', 'focusin']) $('[data-lista]').addEventListener(ev, (e) => { const li = e.target.closest('li'); if (li) pokaz(li.dataset.z) })
$('[data-lista]').addEventListener('click', (e) => { const b = e.target.closest('[data-wybierz]'); if (b) { rez.wybierz(b.dataset.wybierz); doRezerwacji() } })

$('.filtry').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return
  $$('.filtry button').forEach((x) => x.setAttribute('aria-pressed', x === b))
  const f = b.dataset.f
  $$('[data-lista] li').forEach((l) => { l.hidden = !!f && l.dataset.g !== f })
  pokaz($('[data-lista] li:not([hidden])').dataset.z)
})

// Status otwarcia
const s = status()
$('[data-status]').textContent = s.tekst
$('[data-status]').classList.toggle('otwarte', s.otwarte)

// Menu mobilne
const burger = $('.burger'), nav = $('#nav')
const menu = (o) => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Zamknij' : 'Menu'; document.documentElement.style.overflow = o ? 'hidden' : '' }
burger.addEventListener('click', () => menu(!nav.classList.contains('open')))
nav.addEventListener('click', () => menu(false))
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus() } })

// Dolny pasek znika, gdy widać hero albo rezerwację
const widoczne = new Set()
const io = new IntersectionObserver((es) => {
  es.forEach((e) => (e.isIntersecting ? widoczne.add(e.target) : widoczne.delete(e.target)))
  $('[data-bar]').classList.toggle('on', widoczne.size === 0)
})
;[$('.hero .akcje'), $('#rezerwacja'), $('#kontakt')].forEach((el) => io.observe(el))
