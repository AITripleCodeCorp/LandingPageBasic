import { wspolne } from '../../src/firma.js'
import { $, $$, menu, obraz, typografia, wejscia } from '../../src/strona.js'
import { firma, grupy, KROKI, masaze, opinie, pakiety, pierwsza, uslugi, ZDJECIA } from '../../src/bialecki.js'

const ZDJECIE = { plecy: 'kark', nogi: 'stopa', twarz: 'recznik', cialo: 'kamienie', tajski: 'gabinet-reczniki' }
const foto = (k, alt = ZDJECIA[k][0]) => `<img src="${obraz(`bialecki/${k}.webp`)}" alt="${alt}" width="${ZDJECIA[k][1]}" height="${ZDJECIA[k][2]}" loading="lazy">`
const podpis = (k) => `<p class="podpis">${ZDJECIA[k][3] ? 'Zdjęcie poglądowe' : 'Mój gabinet'}</p>`

$('[data-pierwsza]').textContent = `${uslugi[0].nazwa}: ${pierwsza(uslugi[0].cena)} zł zamiast ${uslugi[0].cena} zł.`
$('[data-boczne]').innerHTML = grupy.map((g) => `<div data-dla="${g.id}">${foto(ZDJECIE[g.id], '')}${podpis(ZDJECIE[g.id])}</div>`).join('')
$('[data-cennik]').innerHTML = `${grupy.map((g) => `<section class="grupa" data-grupa="${g.id}"><div class="wlasne">${foto(ZDJECIE[g.id])}${podpis(ZDJECIE[g.id])}</div><h3>${g.nazwa}</h3><p>${g.dla}</p><ul>${g.uslugi.map((u) => `<li><div><b>${u.nazwa}</b><span>${u.opis}</span></div><span>${u.czas} min</span><strong>${u.cena} zł</strong></li>`).join('')}</ul></section>`).join('')}
  <details><summary>Pakiety, 10% taniej</summary><ul>${pakiety.map((p) => `<li><div><b>${masaze(p.ile)} ${p.co}</b></div><span>${p.czas} min</span><strong>${p.cena} zł</strong></li>`).join('')}</ul></details>`
$('[data-kroki]').innerHTML = KROKI.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')
$('[data-opinie]').innerHTML = ['Grzegorz', 'Patrycja', 'Monika'].map((i) => opinie.find((o) => o.imie === i)).map((o) => `<blockquote><p>${o.tekst}</p><footer>${o.imie}, ${o.zabieg}, ${o.kiedy}</footer></blockquote>`).join('')

// Zdjęcie z boku zmienia się razem z grupą cennika
const pokaz = (id) => $$('[data-dla]').forEach((d) => d.classList.toggle('teraz', d.dataset.dla === id))
pokaz(grupy[0].id)
const o = new IntersectionObserver((w) => w.forEach((e) => { if (e.isIntersecting) pokaz(e.target.dataset.grupa) }), { rootMargin: '-40% 0px -60% 0px' })
$$('[data-grupa]').forEach((g) => o.observe(g))

wspolne(firma, { pasek: false })
menu(); wejscia('.od', 0.1); typografia()
