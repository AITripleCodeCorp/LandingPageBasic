// Wspólne dla wersji 1, 2 i 3 Gardens: zdjęcia, podgląd galerii, kontakt i stopka
import './wspolne.css'
import { ALBUMY } from './albumy.js'
import { TEL, TEL_HREF, MAIL, FILMY } from './dane.js'

export const $ = (s, r = document) => r.querySelector(s)
export const $$ = (s, r = document) => [...r.querySelectorAll(s)]
export const src = (n) => `${import.meta.env.BASE_URL}img/gardens/foto/${n}.webp`
export const album = (id) => ALBUMY.find((a) => a.id === id)
export const bezRuchu = matchMedia('(prefers-reduced-motion: reduce)').matches

export const zdjecia = (a) => a.wym.map(([w, h], i) => ({ n: `${a.id}-${i + 1}`, w, h, i, a }))
export const img = (n, alt = '', extra = '') => {
  const m = n.match(/^(.+)-(\d+)$/)
  const wym = m && album(m[1])?.wym[m[2] - 1]
  return `<img src="${src(n)}" alt="${alt}" loading="lazy" decoding="async"${wym ? ` width="${wym[0]}" height="${wym[1]}"` : ''} ${extra}>`
}
export const ileZdjec = (n) => `${n} ${n === 1 ? 'zdjęcie' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? 'zdjęcia' : 'zdjęć'}`

export const LOGO = `<span class="logo" role="img" aria-label="Gardens, architektura krajobrazu"><span aria-hidden="true"><b>GARD</b><i>ENS</i></span><svg viewBox="0 0 200 9" aria-hidden="true"><path d="M2 8C50 3 120 3.500 168 4.500 184 4.800 192 3.500 198 0 194 6 184 7.200 168 6.700 120 5 55 5 2 8Z"/></svg><small aria-hidden="true">Architektura krajobrazu</small></span>`

/* Podgląd zdjęć na cały ekran: strzałki, klawiatura, przesunięcie palcem, pasek miniatur */
const okno = document.createElement('dialog')
okno.className = 'podglad'
okno.setAttribute('aria-label', 'Galeria zdjęć')
okno.innerHTML = `<div class="pg-gora"><p><b></b> <span></span></p><p class="pg-licznik" aria-live="polite"></p><button class="pg-x" aria-label="Zamknij galerię">×</button></div>
<button class="pg-str pg-l" aria-label="Poprzednie zdjęcie">←</button><img class="pg-duze" alt=""><button class="pg-str pg-p" aria-label="Następne zdjęcie">→</button><div class="pg-pasek"></div>`
document.body.append(okno)
let lista = [], poz = 0
const pokaz = (i) => {
  poz = (i + lista.length) % lista.length
  const f = lista[poz], d = $('.pg-duze', okno)
  d.src = src(f.n); d.alt = `${f.a.nazwa}: ${f.a.opis}`
  $('b', okno).textContent = f.a.nazwa
  $('span', okno).textContent = f.a.opis
  $('.pg-licznik', okno).textContent = `${poz + 1} z ${lista.length}`
  $$('.pg-pasek button', okno).forEach((b, j) => {
    b.toggleAttribute('aria-current', j === poz)
    if (j === poz) { const p = b.parentNode; p.scrollLeft = b.offsetLeft - p.clientWidth / 2 + b.clientWidth / 2 }
  })
}
export const otworz = (fotki, i = 0) => {
  lista = fotki
  $('.pg-pasek', okno).innerHTML = fotki.map((f, j) => `<button data-j="${j}" aria-label="Zdjęcie ${j + 1}"><img src="${src(f.n)}" alt="" loading="lazy"></button>`).join('')
  okno.showModal(); pokaz(i)
}
okno.addEventListener('click', (e) => {
  const m = e.target.closest('[data-j]')
  if (m) pokaz(+m.dataset.j)
  else if (e.target.closest('.pg-l')) pokaz(poz - 1)
  else if (e.target.closest('.pg-p')) pokaz(poz + 1)
  else if (e.target === okno || e.target.closest('.pg-x')) okno.close()
})
okno.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') pokaz(poz - 1); if (e.key === 'ArrowRight') pokaz(poz + 1) })
let dotyk = 0
okno.addEventListener('touchstart', (e) => { dotyk = e.touches[0].clientX }, { passive: true })
okno.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - dotyk; if (Math.abs(d) > 50 && !e.target.closest('.pg-pasek')) pokaz(poz - Math.sign(d)) })
// Każdy element z data-album="id" (i opcjonalnie data-nr) otwiera galerię
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-album]')
  if (b) { e.preventDefault(); otworz(zdjecia(album(b.dataset.album)), +(b.dataset.nr || 0)) }
})

export const filmy = () => FILMY.map(([n, id, t]) => `<li><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><span class="kadr">${img('film-' + n)}<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24"/><path d="M19 15v18l15-9z"/></svg></span>${t}</a></li>`).join('')

$$('[data-logo]').forEach((e) => { e.innerHTML = LOGO })
$$('[data-filmy]').forEach((e) => { e.innerHTML = filmy() })
$$('[data-kontakt]').forEach((e) => {
  e.innerHTML = `<div class="k-dane">
  <a class="k-tel" href="${TEL_HREF}">${TEL}</a>
  <p>Poniedziałek do soboty, 7:00–19:00</p>
  <p><a href="mailto:${MAIL}">${MAIL}</a></p>
  <p>Firma Ogrodnicza „Gardens”, Bogdan Masłoń<br>Laskówka Chorąska, ul. Błonie 18<br>33-200 Dąbrowa Tarnowska</p>
  <p class="k-nip">NIP 8711683931, REGON 122488576</p>
  <p class="k-soc"><a href="https://www.facebook.com/Gardens-332119163501180/" target="_blank" rel="noopener">Facebook</a> <a href="https://www.instagram.com/gardens744/" target="_blank" rel="noopener">Instagram</a> <a href="https://www.tiktok.com/@gardens592" target="_blank" rel="noopener">TikTok</a></p></div>
  <form class="k-form"><label>Imię<input name="imie" autocomplete="name"></label><label>E-mail<input name="email" type="email" autocomplete="email" required></label>
  <label class="k-cale">Temat<input name="temat"></label><label class="k-cale">Wiadomość<textarea name="tresc" rows="4" required></textarea></label>
  <button>Wyślij wiadomość</button><p role="status"></p></form>`
  $('form', e).addEventListener('submit', (ev) => { ev.preventDefault(); $('[role=status]', e).textContent = 'To propozycja strony, więc formularz jeszcze niczego nie wysyła.' })
})
$$('[data-stopka]').forEach((e) => { e.innerHTML = `${LOGO}<p>Propozycja wyglądu strony, nie oficjalna strona firmy Gardens. Teksty i zdjęcia pochodzą z ogrody-gardens.pl, stan na 29.12.2026.</p>` })
document.body.insertAdjacentHTML('beforeend', `<a class="pasek-tel" href="${TEL_HREF}">Zadzwoń: ${TEL}</a>`)

/* Suwak „przed i po”: zwykły input range, więc działa też z klawiatury */
export const suwak = (n, opis, w, h) => `<div class="suwak" style="--x:50%;aspect-ratio:${w}/${h}"><img src="${src(n + '-po')}" alt="Po: ${opis}" width="${w}" height="${h}"><img class="s-przed" src="${src(n + '-przed')}" alt="Przed: ${opis}" width="${w}" height="${h}"><span class="s-et s-l">Przed</span><span class="s-et s-r">Po</span><span class="s-linia" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M16 12l-8 8 8 8M24 12l8 8-8 8"/></svg></span><input type="range" min="0" max="100" step="0.1" value="50" aria-label="Przesuń, aby porównać zdjęcia przed i po: ${opis}"></div>`
document.addEventListener('input', (e) => { const s = e.target.closest('.suwak'); if (s) { s.dataset.ruszony = 1; s.style.setProperty('--x', e.target.value + '%') } })
