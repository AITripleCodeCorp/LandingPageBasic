import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, obraz, typografia } from '../../src/strona.js'
import { firma, grupy, masaze, opinie, pakiety, ZDJECIA } from '../../src/bialecki.js'

const CZAS = 5000
const czyje = (imie) => opinie.find((o) => o.imie === imie)
const foto = (k, lazy = true) => `<img src="${obraz(`bialecki/${k}.webp`)}" alt="${ZDJECIA[k][0]}" width="${ZDJECIA[k][1]}" height="${ZDJECIA[k][2]}"${lazy ? ' loading="lazy"' : ''}>`
const podpis = (o) => `<b>${o.imie}</b>, ${o.zabieg}, ${o.kiedy}. Opinia z Booksy, zdjęcie poglądowe.`

// Kadry w scenie 2 i cennik jak repertuar kina
$('[data-kadry]').innerHTML = [['kark', 'Plecy i kark', 'Patrycja'], ['dlon', 'Dłonie', 'Andrzej'], ['stopa', 'Nogi i stopy', 'Magda']]
  .map(([k, n, i]) => `<figure><h3>${n}</h3><div class="kadr">${foto(k)}<p class="napis"><span>${czyje(i).tekst}</span></p></div><figcaption>${podpis(czyje(i))}</figcaption></figure>`).join('')
const seans = (czas, nazwa, opis, cena) => `<li><span>${czas} min</span><div>${nazwa}${opis ? `<small>${opis}</small>` : ''}</div><b>${cena} zł</b></li>`
$('[data-cennik]').innerHTML = `<p class="premiera">Premiera: pierwsza wizyta 20% taniej</p>
  ${grupy.map((g) => `<h3>${g.nazwa}</h3><ul>${g.uslugi.map((u) => seans(u.czas, u.nazwa, u.opis, u.cena)).join('')}</ul>`).join('')}
  <h3>Karnety, 10% taniej</h3><ul>${pakiety.map((p) => seans(p.czas, `${masaze(p.ile)} ${p.co}`, '', p.cena)).join('')}</ul>`

// Film na starcie: trzy ujęcia, a napisy to słowa klientów
const UJECIA = [['olejek', 'Grzegorz'], ['kark', 'Joanna'], ['stopa', 'Mariia']]
const film = $('[data-film]'), ster = $('[data-ster]'), pasek = $('.postep i')
film.innerHTML = UJECIA.map(([k, i], n) => `<figure class="ujecie u-${k}"${n ? ' aria-hidden="true"' : ''}><div>${foto(k, false)}</div><p class="napis"><span>${czyje(i).tekst}</span></p></figure>`).join('')
const ujecia = $$('.ujecie', film)
let nr = 0
const pokaz = (n) => {
  nr = (n + ujecia.length) % ujecia.length
  ujecia.forEach((u, i) => { u.classList.toggle('gra', i === nr); if (i === nr) u.removeAttribute('aria-hidden'); else u.setAttribute('aria-hidden', 'true') })
  $('[data-kto]').innerHTML = podpis(czyje(UJECIA[nr][1])); typografia($('[data-kto]'))
}
pokaz(0)
if (bezRuchu.matches) {
  $('.postep').remove()
  ster.innerHTML = '<button type="button" data-o="-1">Wstecz</button><button type="button" data-o="1">Dalej</button>'
  $$('button', ster).forEach((b) => b.addEventListener('click', () => pokaz(nr + +b.dataset.o)))
} else {
  ster.innerHTML = '<button type="button">Zatrzymaj</button>'
  const b = $('button', ster)
  let stop = false, chwila = false, minelo = 0, ost = 0
  b.addEventListener('click', () => { stop = !stop; b.textContent = stop ? 'Odtwórz' : 'Zatrzymaj'; film.classList.toggle('stoi', stop || chwila) })
  const pauza = (v) => () => { chwila = v; film.classList.toggle('stoi', stop || chwila) }
  film.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pauza(true)() }); film.addEventListener('pointerleave', pauza(false))
  ster.addEventListener('focusin', () => { if (b.matches(':focus-visible')) pauza(true)() }); ster.addEventListener('focusout', pauza(false))
  const klatka = (t) => {
    if (!stop && !chwila && !document.hidden) minelo += Math.min(100, t - ost)
    ost = t
    if (minelo >= CZAS) { minelo = 0; pokaz(nr + 1) }
    pasek.style.transform = `scaleX(${(nr + minelo / CZAS) / ujecia.length})`
    requestAnimationFrame(klatka)
  }
  requestAnimationFrame((t) => { ost = t; klatka(t) })
}

wspolne(firma, { pasek: false })
menu(); typografia()
