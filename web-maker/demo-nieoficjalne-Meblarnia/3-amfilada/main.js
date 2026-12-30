import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, typografia } from '../../src/strona.js'
import { firma, KROKI } from '../../src/firmy/meblarnia.js'

$('[data-kroki]').innerHTML = KROKI.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')
wspolne(firma, { pasek: false })

// Nagłówek ma kolor ściany pokoju, w którym jesteś
const html = document.documentElement, CIEMNE = ['#3a2a33', '#8c6b1f']
const sciana = (k) => { html.style.setProperty('--sciana', k); html.classList.toggle('noc', CIEMNE.includes(k)) }

const scena = $('.scena'), kadr = $('.kadr'), fotki = $('.fotki'), otwarte = $('.otwarte')
if (!bezRuchu.matches) {
  // Start: przewijanie otwiera drzwi, powiększa przejście i wpuszcza do salonu
  scena.classList.add('gra'); delete scena.dataset.sciana
  kadr.insertAdjacentHTML('beforeend', '<div class="wnetrze" aria-hidden="true"></div>')
  const wnetrze = $('.wnetrze'), napisy = [$('.tekst'), $('.akcje')], telefon = matchMedia('(max-width: 900px)')
  const odcinek = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)))
  let czeka = 0
  const rysuj = () => {
    czeka = 0
    const p = odcinek(scrollY, 0, scena.offsetHeight - kadr.offsetHeight), z = odcinek(p, 0.22, 0.76)
    if (scrollY < scena.offsetHeight - 90) sciana(p > 0.68 ? '#b7c3be' : '#e9ded2')
    otwarte.style.opacity = odcinek(p, 0.02, 0.25)
    fotki.style.transform = `translateX(-50%) scale(${1 + (telefon.matches ? 1.4 : 2.2) * z * z})`
    const n = 1 - odcinek(p, 0.22, 0.4)
    napisy.forEach((e) => { e.style.opacity = n; e.style.visibility = n ? '' : 'hidden' })
    wnetrze.style.opacity = odcinek(p, 0.56, 0.75)
  }
  addEventListener('scroll', () => { czeka ||= requestAnimationFrame(rysuj) }, { passive: true }); addEventListener('resize', rysuj); rysuj()
  // Drzwi między pokojami otwierają się raz, gdy dojdziesz do nich
  html.classList.add('ruch')
  const o = new IntersectionObserver((w) => w.forEach((e) => { if (e.isIntersecting) { o.unobserve(e.target); e.target.classList.add('uchylone') } }), { threshold: 0.75 })
  $$('[data-drzwi]').forEach((d) => o.observe(d))
}

const s = new IntersectionObserver((w) => w.forEach((e) => { if (e.isIntersecting) sciana(e.target.dataset.sciana) }), { rootMargin: '-90px 0px -89% 0px' })
$$('[data-sciana]').forEach((e) => s.observe(e))

menu(); typografia()
