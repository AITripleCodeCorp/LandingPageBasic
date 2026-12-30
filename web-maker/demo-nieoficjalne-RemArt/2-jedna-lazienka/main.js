import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, USLUGI, REALIZACJE, img, duze } from '../../src/remart/dane.js'

$('.uslugi dl').innerHTML = USLUGI.map(([n, o]) => `<div><dt>${n}</dt><dd>${o}</dd></div>`).join('')
$('.pasek').innerHTML = REALIZACJE.slice(1).flatMap((r) => r.foto).filter(([n]) => !['bursztyn', 'cegla-bok'].includes(n)).map(([n, p]) => `<figure>${duze(n, p)}<figcaption>${p}</figcaption></figure>`).join('')

// Na komputerze zdjęcie stoi w miejscu i zmienia się razem z krokiem, który jest na środku ekranu
const kroki = $$('.spacer li'), kadry = $$('.kadr img')
const pokaz = (i) => {
  kadry.forEach((k, j) => k.classList.toggle('jest', j <= i))
  kroki.forEach((k, j) => k.classList.toggle('teraz', j === i))
  $('.licznik').textContent = `${i + 1} z ${kroki.length}`
}
pokaz(0)
const o = new IntersectionObserver((w) => w.forEach((e) => { if (e.isIntersecting) pokaz(kroki.indexOf(e.target)) }), { rootMargin: '-50% 0px -50% 0px' })
kroki.forEach((k) => o.observe(k))
// Zdjęcia do kroków dociągają się chwilę wcześniej, żeby przy przewijaniu nie było pustego kadru
new IntersectionObserver((w, ja) => { if (w[0].isIntersecting && matchMedia('(min-width: 901px)').matches) { kadry.forEach((k) => { k.loading = 'eager' }); ja.disconnect() } }, { rootMargin: '600px' }).observe($('.spacer'))

wspolne(firma); menu(); powieksz(); typografia()
