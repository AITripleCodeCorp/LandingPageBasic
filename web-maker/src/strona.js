// Wspólne dla wersji ze zdjęciami: nagłówek z menu na telefonie i powiększanie zdjęć. Wygląd bazowy jest w strona.css.
import './strona.css'
import { bezSierot } from './firma.js'

export const $ = (s, r = document) => r.querySelector(s)
export const $$ = (s, r = document) => [...r.querySelectorAll(s)]
export const bezRuchu = matchMedia('(prefers-reduced-motion: reduce)')
export const obraz = (plik) => `${import.meta.env.BASE_URL}img/${plik}`

/** Menu na telefonie: przycisk [data-menu] otwiera nawigację z aria-controls. Zamyka link, Escape i powrót do szerokiego okna. */
export function menu(wasko = '(max-width: 900px)') {
  const p = $('[data-menu]'), n = document.getElementById(p.getAttribute('aria-controls')), m = matchMedia(wasko)
  const reszta = $$('main, footer')
  const ustaw = (on) => {
    document.documentElement.classList.toggle('menu-otwarte', on)
    p.setAttribute('aria-expanded', on); p.textContent = on ? 'Zamknij' : 'Menu'
    reszta.forEach((e) => { e.inert = on })
  }
  ustaw(false)
  p.addEventListener('click', () => ustaw(p.getAttribute('aria-expanded') !== 'true'))
  n.addEventListener('click', (e) => { if (e.target.closest('a')) ustaw(false) })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && p.getAttribute('aria-expanded') === 'true') { ustaw(false); p.focus() } })
  m.addEventListener('change', () => ustaw(false))
}

/** Powiększanie: każdy <button data-duze="podpis"> ze zdjęciem w środku. Strzałki, Escape i przesunięcie palcem. */
export function powieksz() {
  const lista = $$('[data-duze]')
  if (!lista.length) return
  const okno = document.createElement('dialog')
  okno.className = 'duze'
  okno.setAttribute('aria-label', 'Powiększone zdjęcie')
  okno.innerHTML = `<figure><img alt=""><figcaption></figcaption></figure><p aria-live="polite"></p><button type="button" data-w="-1">Poprzednie</button><button type="button" data-w="1">Następne</button><button type="button" data-w="0">Zamknij</button>`
  document.body.append(okno)
  let i = 0
  const pokaz = (n) => {
    i = (n + lista.length) % lista.length
    const z = $('img', lista[i]), d = $('img', okno)
    d.src = lista[i].dataset.plik ? obraz(lista[i].dataset.plik) : z.src; d.alt = z.alt
    $('figcaption', okno).innerHTML = bezSierot(lista[i].dataset.duze); $('p', okno).textContent = `${i + 1} z ${lista.length}`
  }
  lista.forEach((b, n) => b.addEventListener('click', () => { pokaz(n); okno.showModal() }))
  okno.addEventListener('click', (e) => { const w = e.target.dataset.w; if (w === '0' || e.target === okno) okno.close(); else if (w) pokaz(i + +w) })
  okno.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') pokaz(i - 1); if (e.key === 'ArrowRight') pokaz(i + 1) })
  let x = 0
  okno.addEventListener('touchstart', (e) => { x = e.touches[0].clientX }, { passive: true })
  okno.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 50) pokaz(i - Math.sign(d)) })
}

/** Dodaje klasę .widac, gdy element pierwszy raz wejdzie na ekran. Stan początkowy pisz pod .ruch, żeby bez JS treść była widoczna.
    Nie dawaj clip-path na obserwowany element, tylko na jego dziecko, bo przycięty do zera nigdy nie „wejdzie”. */
export function wejscia(sel, prog = 0.2) {
  document.documentElement.classList.add('ruch')
  const o = new IntersectionObserver((w) => w.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('widac'); o.unobserve(e.target) } }), { threshold: prog })
  $$(sel).forEach((e) => o.observe(e))
}

/** Twarde spacje w całym HTML strony, żeby w plikach pisać zwykłym tekstem. Wołaj na końcu, po wypełnieniu treści z JS. */
export function typografia(gdzie = document.body) {
  const w = document.createTreeWalker(gdzie, NodeFilter.SHOW_TEXT, (n) => /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.tagName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
  for (let n; (n = w.nextNode());) {
    const t = n.data.replace(/(^|[\s(„])([aiouwz])\s+(?=\S)/gi, '$1$2\u00a0').replace(/(\d) (?=min|zł|kg|km|cm|lat|opini|z \d)/g, '$1\u00a0')
      .replace(/\b(\d{3}) (\d{3}) (\d{3})\b/g, '$1\u00a0$2\u00a0$3').replace(/(\d)–(\d)/g, '$1\u2060–\u2060$2')
    if (t !== n.data) n.data = t
  }
}
