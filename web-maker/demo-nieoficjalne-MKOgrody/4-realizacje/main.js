import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, PRACE, FOTO, OPINIE, img, duze } from '../../src/mk/dane.js'
import wymiary from '../../src/mk/wymiary.json'

const podpis = Object.fromEntries(FOTO)
const PANELE = [['rabata', 'Rabata'], ['niwaki', 'Drzewko'], ['kora', 'Trawy'], ['sadzenie', 'Sadzenie'], ['brzozy', 'Trawnik']]
const LISTA = [['rabata', 'Rabaty z kory i kamienia'], ['brzozy', 'Nowe trawniki'], ['kora', 'Trawy i kwiaty'], ['sadzenie', 'Sadzenie krzewów'], ['niwaki', 'Formowane drzewka'], ['zywoplot', 'Wysokie żywopłoty'], ['podjazd', 'Rabaty przy podjeździe'], ['koparka', 'Równanie terenu'], ['taczka', 'Rozwożenie ziemi']]
// Rzędy galerii z grup po dwa zdjęcia: na komputerze grupy stoją obok siebie, na telefonie jedna pod drugą
const RZEDY = [[['rabata', 'niwaki'], ['kora', 'brzozy']], [['sadzenie', 'koparka'], ['taczka', 'podjazd'], ['zywoplot', 'trzy-etapy']]]
const p = (n) => wymiary[n][0] / wymiary[n][1]

$('.panele').innerHTML = PANELE.map(([n, t]) => `<li><button type="button" data-pokaz="${n}">${img(n, podpis[n], 'fetchpriority="high"')}<span>${t}</span></button></li>`).join('')
$('.lista').innerHTML = LISTA.map(([n, t]) => `<li><button type="button" data-pokaz="${n}">${img(n)}<b>${t}</b></button></li>`).join('')
$('.kadr').innerHTML = LISTA.map(([n]) => `<figure data-k="${n}">${img(n)}<figcaption>${podpis[n]}</figcaption></figure>`).join('')
$('.sciana').innerHTML = RZEDY.map((r) => `<div class="rzad">${r.map((g) => `<div style="--p:${g.reduce((s, n) => s + p(n), 0).toFixed(3)}">${g.map((n) => `<figure style="--p:${p(n).toFixed(3)}" data-f="${n}">${duze(n, podpis[n])}</figure>`).join('')}</div>`).join('')}</div>`).join('')
$('.pasmo ul').innerHTML = PRACE.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')
$('.cytaty').innerHTML = OPINIE.map(([t, kto]) => `<blockquote><p>„${t}”</p><footer>${kto}, opinia w Google</footer></blockquote>`).join('')

// Najechanie na pracę pokazuje jej zdjęcie, kliknięcie otwiera je w galerii
const kadr = (n) => {
  $$('.kadr figure').forEach((f) => { const on = f.dataset.k === n; f.classList.toggle('jest', on); if (on) $('img', f).loading = 'eager' })
  $$('.lista button').forEach((b) => b.classList.toggle('jest', b.dataset.pokaz === n))
}
for (const z of ['pointerover', 'focusin']) $('.lista').addEventListener(z, (e) => { const b = e.target.closest('button'); if (b) kadr(b.dataset.pokaz) })
kadr('rabata')

wspolne(firma); menu(); powieksz(); typografia()
$$('[data-pokaz]').forEach((b) => b.addEventListener('click', () => $(`[data-f="${b.dataset.pokaz}"] button`).click()))
