import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, PRACE, FOTO, OPINIE, img, duze } from '../../src/mk/dane.js'

// O czym warto powiedzieć przez telefon, w tej samej kolejności co PRACE
const PYTANIA = [
  ['Jak duża jest działka', 'Czy teren jest już równy', 'Czy masz projekt'],
  ['Ile miejsca chcesz obsadzić', 'Jak dużo jest tam słońca', 'Jakie rośliny lubisz'],
  ['Co chcesz posadzić', 'Ile mniej więcej sztuk', 'Czy rośliny są już kupione'],
  ['Jak wysokie są rośliny', 'Jak długi jest żywopłot', 'Czy da się do nich podejść'],
  ['Jak duży jest trawnik', 'Raz czy regularnie', 'Jak wysoka jest teraz trawa'],
  ['Co trzeba przekopać lub wyrównać', 'Jak duży jest teren', 'Czy wjedzie tam koparka'],
]
const podpis = Object.fromEntries(FOTO)
$('.wybor').innerHTML = PRACE.map(([n]) => `<button type="button">${n}</button>`).join('')
$('.zdj').innerHTML = PRACE.map(([, , f], i) => img(f, '', i ? 'loading="lazy"' : 'fetchpriority="high"')).join('')
const wybierz = (i) => {
  $$('.wybor button').forEach((b, n) => b.setAttribute('aria-pressed', n === i))
  $$('.zdj img').forEach((z, n) => { z.classList.toggle('jest', n === i); if (n === i) z.loading = 'eager' })
  $('.karta').innerHTML = `<h2>${PRACE[i][0]}</h2><p>${PRACE[i][1]}</p><h3>Przez telefon powiedz:</h3><ul>${PYTANIA[i].map((p) => `<li>${p}</li>`).join('')}</ul><a class="btn" href="${firma.cta.href}">Zadzwoń: ${firma.telefon}</a>`
  typografia($('.karta'))
}
$$('.wybor button').forEach((b, i) => b.addEventListener('click', () => wybierz(i)))
wybierz(0)
$('.mozaika').innerHTML = ['rabata', 'niwaki', 'kora', 'sadzenie', 'taczka', 'brzozy', 'koparka', 'zywoplot'].map((n) => duze(n, podpis[n])).join('')
$('.cytaty').innerHTML = OPINIE.map(([t, kto]) => `<blockquote><p>„${t}”</p><footer>${kto}, opinia w Google</footer></blockquote>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
