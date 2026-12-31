import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, USLUGI, REALIZACJE, duze } from '../../src/remart/dane.js'

const foto = Object.fromEntries(REALIZACJE.map((r) => [r.id, r]))
const PRACE = [
  { ...foto.kamien, foto: foto.kamien.foto.filter(([n]) => n !== 'calosc-2' && n !== 'wanna-2') },
  foto.bursztyn,
  { ...foto.inne, nazwa: 'Poddasze, cegła, czerń', opis: 'Łazienka pod skosem, ceglana ściana, hol i ciemne łazienki.', foto: [...foto.poddasze.foto, ...foto.inne.foto] },
]
$('#realizacje').innerHTML = PRACE.map((r, i) => `<section class="praca" aria-labelledby="p${i}"><div class="p-gora"><h2 id="p${i}">${r.nazwa}</h2><p>${r.opis}</p><div class="strzalki"><button type="button" data-w="-1" aria-label="Poprzednie zdjęcia">←</button><button type="button" data-w="1" aria-label="Następne zdjęcia">→</button></div></div>
  <div class="tasma" tabindex="0" role="group" aria-label="Zdjęcia: ${r.nazwa}">${r.foto.map(([n, p]) => `<figure>${duze(n, p)}<figcaption>${p}</figcaption></figure>`).join('')}</div></section>`).join('')
// Taśma to zwykłe przewijanie w bok, strzałki tylko je popychają
$$('.praca').forEach((s) => {
  const t = $('.tasma', s), [wstecz, dalej] = $$('.strzalki button', s)
  const stan = () => { wstecz.disabled = t.scrollLeft < 8; dalej.disabled = t.scrollLeft > t.scrollWidth - t.clientWidth - 8 }
  $('.strzalki', s).addEventListener('click', (e) => { const w = +e.target.dataset.w; if (w) t.scrollBy({ left: w * t.clientWidth * 0.7, behavior: bezRuchu.matches ? 'auto' : 'smooth' }) })
  t.addEventListener('scroll', stan, { passive: true }); new ResizeObserver(stan).observe(t)
})
$('.uslugi ul').innerHTML = USLUGI.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
