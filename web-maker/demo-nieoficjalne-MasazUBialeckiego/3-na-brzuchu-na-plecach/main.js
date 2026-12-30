import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, obraz, typografia } from '../../src/strona.js'
import { firma, grupy, masaze, opinie, pakiety, pierwsza, uslugi, ZDJECIA } from '../../src/bialecki.js'

const tyl = (u) => /tył ciała/.test(u.nazwa)
// Ułożenie: które masaże, zdjęcie na starcie, zdjęcie przy liście i słowo z pola „zabieg” w opiniach
const ULOZENIA = [
  { id: 'na-brzuchu', nazwa: 'Na brzuchu', lista: uslugi.filter((u) => ['plecy', 'nogi'].includes(u.grupa) || tyl(u)), img: 'kark', obok: 'stopa', opinia: /plec/ },
  { id: 'na-plecach', nazwa: 'Na plecach', lista: uslugi.filter((u) => u.grupa === 'twarz'), img: 'dlon', obok: 'recznik', opinia: /twarz/ },
  { id: 'tak-i-tak', nazwa: 'Tak i tak', lista: uslugi.filter((u) => u.grupa === 'cialo' && !tyl(u)), img: 'stopa', obok: 'dlon', opinia: /całe/ },
  { id: 'w-ubraniu', nazwa: 'W ubraniu', lista: uslugi.filter((u) => u.grupa === 'tajski'), img: 'gabinet-reczniki', obok: 'gabinet', opinia: /tajski/ },
]
const foto = (k, klasa = '') => `<img${klasa && ` class="${klasa}"`} src="${obraz(`bialecki/${k}.webp`)}" alt="${ZDJECIA[k][0]}" width="${ZDJECIA[k][1]}" height="${ZDJECIA[k][2]}">`
const podpis = (k) => (ZDJECIA[k][3] ? 'Zdjęcie poglądowe' : 'Mój gabinet')
const wiersz = (u) => `<li><div><h3>${u.nazwa}</h3><p>${u.opis}</p>${/kamieni/.test(u.nazwa) ? `<figure>${foto('kamienie')}<figcaption class="podpis">Zdjęcie poglądowe</figcaption></figure>` : ''}</div><p class="ile"><span>${u.czas} min</span><b>${u.cena} zł</b><small>pierwsza wizyta ${pierwsza(u.cena)} zł</small></p></li>`

$('[data-ulozenia]').innerHTML = ULOZENIA.map((x) => `<label><input type="radio" name="ulozenie" value="${x.id}"><span>${x.nazwa}</span></label>`).join('')
$('[data-wszystkie]').textContent = `Pokaż wszystkie ${masaze(uslugi.length)}`
$('[data-cennik]').innerHTML = [...grupy.map((g) => [g.nazwa, g.uslugi.map((u) => [u.nazwa, u.czas, u.cena])]), ['Pakiety, 10% taniej', pakiety.map((p) => [`${masaze(p.ile)} ${p.co}`, p.czas, p.cena])]]
  .map(([n, l]) => `<div><h3>${n}</h3><ul>${l.map(([a, b, c]) => `<li><span>${a}</span><span>${b} min</span><b>${c} zł</b></li>`).join('')}</ul></div>`).join('')
wspolne(firma, { pasek: false })

const lozko = $('[data-lozko]'), wynik = $('[data-wynik]'), lista = $('[data-masaze]'), cytat = $('[data-opinia]')
let teraz = null, kolejka = [], nr = 0
const opinia = () => { const o = kolejka[nr]; cytat.innerHTML = `<p>${o.tekst}</p><footer>${o.imie}, ${o.zabieg}, ${o.kiedy}</footer>`; typografia(cytat) }
$$('[data-krok]').forEach((b) => b.addEventListener('click', () => { nr = (nr + +b.dataset.krok + kolejka.length) % kolejka.length; opinia() }))

async function poloz(id, ruch = true) {
  const x = ULOZENIA.find((u) => u.id === id) || ULOZENIA[0]
  if (x === teraz) return
  teraz = x
  $(`input[value="${x.id}"]`).checked = true
  const od = Math.min(...x.lista.map((u) => u.cena)), n = x.lista.length
  wynik.textContent = n > 1 ? `${x.nazwa}: ${masaze(n)} od ${od} zł` : `${x.nazwa}: 1 masaż za ${od} zł`
  kolejka = [...opinie.filter((o) => x.opinia.test(o.zabieg)), ...opinie.filter((o) => !x.opinia.test(o.zabieg))]; nr = 0; opinia()
  lista.innerHTML = `<figure class="obok">${foto(x.obok)}<figcaption class="podpis">${podpis(x.obok)}</figcaption></figure><div><h2>${x.nazwa}</h2><ul class="lista">${x.lista.map(wiersz).join('')}</ul></div>`
  typografia(lista); typografia(wynik)
  const podmien = () => { lozko.innerHTML = foto(teraz.img); $('[data-podpis]').textContent = podpis(teraz.img) }
  if (!ruch || bezRuchu.matches) return podmien()
  lista.animate([{ opacity: 0 }, { opacity: 1 }], 200)
  // Zdjęcie obraca się wokół długiej osi, jak ktoś, kto przekręca się na łóżku
  const nowe = new Image(); nowe.src = obraz(`bialecki/${x.img}.webp`)
  lozko.getAnimations().forEach((a) => a.cancel())
  await Promise.all([lozko.animate([{ transform: 'rotateX(0)' }, { transform: 'rotateX(90deg)' }], { duration: 280, easing: 'ease-in', fill: 'forwards' }).finished, nowe.decode().catch(() => {})]).catch(() => {})
  if (teraz !== x) return
  podmien(); lozko.getAnimations().forEach((a) => a.cancel())
  lozko.animate([{ transform: 'rotateX(-90deg)' }, { transform: 'rotateX(0)' }], { duration: 280, easing: 'ease-out' })
}
$('[data-ulozenia]').addEventListener('change', (e) => { history.replaceState(null, '', `#${e.target.value}`); poloz(e.target.value) })
addEventListener('hashchange', () => { if (ULOZENIA.some((u) => `#${u.id}` === location.hash)) poloz(location.hash.slice(1)) })
poloz(location.hash.slice(1), false)

menu(); typografia()
