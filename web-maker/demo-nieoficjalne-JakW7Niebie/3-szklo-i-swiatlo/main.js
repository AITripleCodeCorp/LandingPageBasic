import { nieba, dodatkowo, opinie } from '../../src/niebo.js'
import { pasekOpinii } from '../../src/pasek-opinii.js'
const $ = (s) => document.querySelector(s)

// Półka z narzędziami
const polka = $('[data-polka]')
const panele = [...polka.children]
const skok = () => panele[1].offsetLeft - panele[0].offsetLeft
const koniec = () => polka.scrollLeft + polka.clientWidth >= polka.scrollWidth - 4
const [wstecz, dalej] = document.querySelectorAll('[data-krok]')
function odswiez() {
  const i = koniec() ? panele.length - 1 : Math.round(polka.scrollLeft / skok())
  $('[data-licznik]').textContent = panele[i].querySelector('h2').textContent
  wstecz.disabled = polka.scrollLeft < 4
  dalej.disabled = koniec()
}
$('[data-spis]').addEventListener('click', (e) => {
  const b = e.target.closest('button')
  if (b) polka.scrollBy({ left: Number(b.dataset.krok) * skok(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
})
polka.addEventListener('scroll', odswiez, { passive: true })
addEventListener('resize', odswiez)
odswiez()

// Cennik jako tabela: krótko, godzina, dłużej
const kom = (ceny, h) => `<td data-h="${h}">${ceny.map(([m, c]) => `<span><b>${c} zł</b>${h === '60 minut' ? '' : ` <small>${m} min</small>`}</span>`).join('')}</td>`
const rzad = (u) => `<tr${''}><th scope="row">${u.nazwa}</th>${kom(u.ceny.filter(([m]) => m < 60), 'Krótko')}${kom(u.ceny.filter(([m]) => m === 60), '60 minut')}${kom(u.ceny.filter(([m]) => m > 60), 'Dłużej')}</tr>`
$('[data-tabela]').innerHTML = [...nieba, { nazwa: 'Dodatkowo', uslugi: [dodatkowo] }].map((n) => `<tr class="grupa"><th colspan="4" scope="colgroup">${n.nazwa}</th></tr>${n.uslugi.map(rzad).join('')}`).join('')

pasekOpinii($('#opinie'), opinie, { kierunek: -1, predkosc: 44 })
