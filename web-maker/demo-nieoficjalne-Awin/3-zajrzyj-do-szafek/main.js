import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, WNETRZA, KUCHNIE, OFERTA, duze } from '../../src/awin/dane.js'

const KOLORY = [['Biały', '#fbfbf8', '#23303a'], ['Kremowy', '#efe2c4', '#33270f'], ['Szary', '#8a9499', '#10171b'], ['Czerwony', '#b3121f', '#fff'], ['Czarny', '#1b1e21', '#fff']]
$('fieldset').insertAdjacentHTML('beforeend', KOLORY.map(([n, t, c], i) => `<label title="${n}"><input type="radio" name="kolor" value="${i}"${i ? '' : ' checked'}><i style="background:${t}"></i><span>${n}</span></label>`).join(''))
$('fieldset').addEventListener('change', (e) => { const [, t, c] = KOLORY[e.target.value], z = $('.zabudowa').style; z.setProperty('--front', t); z.setProperty('--uchwyt', c) })
$('.zabudowa').innerHTML = WNETRZA.map(([z, n, o, typ], i) => `<div class="szafka ${typ}" style="--i:${i}"><div class="srodek">${duze(z, `${n}. ${o}`)}<p>${n}</p></div><button type="button" class="front" aria-expanded="false" aria-label="Otwórz: ${n}"></button></div>`).join('')
const szafki = $$('.szafka')
const otworz = (s, on) => { s.classList.toggle('otwarta', on); $('.front', s).setAttribute('aria-expanded', on); $('.front', s).inert = on; $('.srodek', s).inert = !on; stan() }
const stan = () => { const w = szafki.every((s) => s.classList.contains('otwarta')); $('.wszystkie').textContent = w ? 'Zamknij wszystkie' : 'Otwórz wszystkie'; $('.wszystkie').setAttribute('aria-pressed', w) }
// Dwie szafki są otwarte od razu, żeby było widać, na czym to polega
szafki.forEach((s, i) => otworz(s, i === 1 || i === 6))
$('.zabudowa').addEventListener('click', (e) => { const f = e.target.closest('.front'); if (f) { const s = f.parentNode; otworz(s, true); $('.srodek button', s).focus({ preventScroll: true }) } })
$('.wszystkie').addEventListener('click', () => { const w = szafki.every((s) => s.classList.contains('otwarta')); szafki.forEach((s) => otworz(s, !w)) })
$('.siatka').innerHTML = [100, 71, 92, 84, 97, 73, 95, 81, 96].map((id) => KUCHNIE.find((k) => k.id === id)).map((k) => `<figure>${duze(k.foto[0][0], `${k.nazwa}. ${k.opis}`)}<figcaption>${k.nazwa}</figcaption></figure>`).join('')
$('.oferta ul').innerHTML = OFERTA.map(([n, o]) => `<li><h3>${n}</h3><p>${o}</p></li>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
