import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, USLUGI, REALIZACJE, img, duze } from '../../src/remart/dane.js'

const podpis = Object.fromEntries(REALIZACJE.flatMap((r) => r.foto))
// Co widać na zdjęciu. Pierwsze zdjęcie w każdej grupie jest największe.
const GRUPY = {
  Wybrane: ['calosc', 'bursztyn-prysznic', 'wneki', 'umywalka', 'poddasze', 'bursztyn-4', 'umywalka-kamien', 'cegla', 'prysznic-front'],
  Wanny: ['poddasze', 'wanna', 'wanna-bok', 'calosc-2', 'czern'],
  Prysznice: ['prysznic-front', 'bursztyn-prysznic', 'prysznic', 'prysznic-wc', 'bursztyn-4'],
  Umywalki: ['umywalka', 'umywalka-kamien', 'bursztyn', 'czern-umywalka', 'bursztyn-3'],
  Światło: ['bursztyn-4', 'wneki', 'poddasze', 'prysznic', 'hol'],
  Ściany: ['kamien', 'wneki', 'cegla', 'bursztyn', 'cegla-bok'],
}
const wszystkie = [...new Set(Object.values(GRUPY).flat())]
$('.filtry').innerHTML = Object.keys(GRUPY).map((g) => `<button type="button">${g}</button>`).join('')
$('.mozaika').innerHTML = wszystkie.map((n) => duze(n, podpis[n], 'k')).join('')
const kafle = Object.fromEntries($$('.mozaika button').map((b, i) => [wszystkie[i], b]))
const pokaz = (grupa) => {
  $$('.filtry button').forEach((b) => b.setAttribute('aria-pressed', b.textContent === grupa))
  wszystkie.forEach((n) => { kafle[n].hidden = !GRUPY[grupa].includes(n) })
  $('.mozaika').prepend(...GRUPY[grupa].map((n) => kafle[n]))
}
$('.filtry').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return
  if (document.startViewTransition && !bezRuchu.matches) document.startViewTransition(() => pokaz(b.textContent)); else pokaz(b.textContent)
})
pokaz('Wybrane')
$('.uslugi').innerHTML = USLUGI.map(([n, o]) => `<li class="k"><h3>${n}</h3><p>${o}</p></li>`).join('') + `<li class="k k-foto" aria-hidden="true">${img('hol')}</li><li class="k k-foto" aria-hidden="true">${img('prysznic')}</li>`

wspolne(firma); menu(); powieksz(); typografia()
