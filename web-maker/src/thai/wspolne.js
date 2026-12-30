// Wspólne dla nowych wersji Thai Organic: zdjęcia, galeria na cały ekran, logo, cennik, kontakt i stopka
import '../puls.css'
import './wspolne.css'
import { bezSierot } from '../firma.js'
import { WYM } from './wymiary.js'
import { BOOKSY, TEL, TEL_HREF, MAIL, MAPA, GODZINY, ZABIEGI, KOBIDO, GRUPY, VOUCHER } from './dane.js'

export const $ = (s, r = document) => r.querySelector(s)
export const $$ = (s, r = document) => [...r.querySelectorAll(s)]
export const t = bezSierot
export const src = (n) => `${import.meta.env.BASE_URL}img/thai/foto/${n}.webp`
export const img = (n, alt = '', extra = '') => `<img src="${src(n)}" alt="${alt}" width="${WYM[n][0]}" height="${WYM[n][1]}" ${extra || 'loading="lazy" decoding="async"'}>`
export const zl = (n) => `${n}&nbsp;zł`
export const booksy = (tekst = 'Umów wizytę na Booksy', k = 'btn') => `<a class="${k} puls" href="${BOOKSY}" target="_blank" rel="noopener">${tekst}</a>`
export const zabieg = (id) => ZABIEGI.find((z) => z.id === id)

const znak = `${import.meta.env.BASE_URL}img/thai/znak.webp`
export const LOGO = `<span class="logo" role="img" aria-label="Thai Organic, Ethno Nature Spa"><span aria-hidden="true"><b>THAI</b><i style="--znak:url(${znak})"></i><u>RGANIC</u></span><small aria-hidden="true">Ethno Nature Spa</small></span>`

/* Galeria: każdy przycisk z data-foto="nazwa" otwiera zdjęcie, a sąsiednie bierze z tego samego [data-galeria] */
const okno = document.createElement('dialog')
okno.className = 'podglad'
okno.setAttribute('aria-label', 'Galeria zdjęć')
okno.innerHTML = '<div class="pg-gora"><p></p><span aria-live="polite"></span><button class="pg-x" aria-label="Zamknij galerię">×</button></div><button class="pg-l" aria-label="Poprzednie zdjęcie">←</button><img alt=""><button class="pg-p" aria-label="Następne zdjęcie">→</button>'
document.body.append(okno)
let lista = [], poz = 0
const pokaz = (i) => {
  poz = (i + lista.length) % lista.length
  const [n, opis] = lista[poz], d = $('img', okno)
  d.src = src(n); d.alt = opis; $('p', okno).textContent = opis; $('span', okno).textContent = `${poz + 1} z ${lista.length}`
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-foto]'); if (!b) return
  const wszystkie = $$('[data-foto]', b.closest('[data-galeria]') ?? b.parentNode)
  lista = wszystkie.map((x) => [x.dataset.foto, x.dataset.opis]); okno.showModal(); pokaz(wszystkie.indexOf(b))
})
okno.addEventListener('click', (e) => { if (e.target.closest('.pg-l')) pokaz(poz - 1); else if (e.target.closest('.pg-p')) pokaz(poz + 1); else if (e.target === okno || e.target.closest('.pg-x')) okno.close() })
okno.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') pokaz(poz - 1); if (e.key === 'ArrowRight') pokaz(poz + 1) })
let dotyk = 0
okno.addEventListener('touchstart', (e) => { dotyk = e.touches[0].clientX }, { passive: true })
okno.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - dotyk; if (Math.abs(d) > 50) pokaz(poz - Math.sign(d)) })
export const kafel = ([n, opis], k = '') => `<button class="${k}" data-foto="${n}" data-opis="${opis}">${img(n, opis)}<span>${t(opis)}</span></button>`

/* Pełny cennik: jedna tabela na grupę */
const CZASY = [60, 90, 120]
const tabela = (nazwa, l) => {
  const czasy = CZASY.filter((m) => l.some((z) => z.ceny.some(([x]) => x === m)))
  return `<table><caption>${nazwa}</caption><thead><tr><th scope="col">Zabieg</th>${czasy.map((m) => `<th scope="col">${m}&nbsp;min</th>`).join('')}</tr></thead><tbody>${l.map((z) => `<tr><th scope="row">${t(z.nazwa)}</th>${czasy.map((m) => { const c = z.ceny.find(([x]) => x === m); return `<td>${c ? zl(c[1]) : ''}</td>` }).join('')}</tr>`).join('')}</tbody></table>`
}
export const cennik = (grupy = GRUPY.map(([g]) => g), twarz = true) => {
  const kob = twarz ? tabela('Masaż twarzy kobido', [...KOBIDO.map((k) => ({ ...k, nazwa: `Kobido ${k.nazwa}` })), zabieg('peelingtwarzy')]) : ''
  return kob + GRUPY.filter(([g]) => grupy.includes(g)).map(([g, n]) => tabela(n, ZABIEGI.filter((z) => z.g === g && z.id !== 'kapiel'))).join('') + '<p class="c-uwaga">Kąpiel w&nbsp;bali: 30&nbsp;min, 139&nbsp;zł, samemu albo we dwoje.</p>'
}

$$('[data-logo]').forEach((e) => { e.innerHTML = LOGO })
$$('[data-booksy]').forEach((e) => { e.outerHTML = booksy(e.dataset.booksy || undefined, `btn ${e.className}`) })
$$('[data-kontakt]').forEach((e) => {
  e.innerHTML = `<div class="k-dane"><a class="k-tel" href="${TEL_HREF}">${TEL}</a><p><a href="mailto:${MAIL}">${MAIL}</a></p><address>Romanowicza 57A<br>33-100 Tarnów</address><p class="k-soc"><a href="${MAPA}" target="_blank" rel="noopener">Pokaż na mapie</a><a href="https://www.instagram.com/thaiorganic.tarnow/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/thaiorganic.tarnow" target="_blank" rel="noopener">Facebook</a></p></div>
  <div class="k-czas"><dl>${GODZINY.map(([d, g]) => `<div><dt>${d}</dt><dd>${g}</dd></div>`).join('')}</dl><p>${t('Parking przy salonie jest bezpłatny. Zapłacisz też kartą.')}</p><p class="k-akcje">${booksy()}<a class="btn drugi" href="${VOUCHER}" target="_blank" rel="noopener">Kup voucher</a></p></div>`
})
$$('[data-stopka]').forEach((e) => { e.innerHTML = `${LOGO}<p>${t('Propozycja wyglądu strony, nie oficjalna strona salonu Thai Organic Tarnów. Zdjęcia i dane pochodzą z thaiorganic.pl i profilu salonu na Booksy, stan na 30.12.2026. Ceny regularne, bez promocji.')}</p>` })
document.body.insertAdjacentHTML('beforeend', `<div class="pasek"><a href="${TEL_HREF}">Zadzwoń</a>${booksy('Umów wizytę', 'p-b')}</div>`)
