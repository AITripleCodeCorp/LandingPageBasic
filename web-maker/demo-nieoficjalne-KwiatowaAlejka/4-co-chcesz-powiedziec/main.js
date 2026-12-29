import { wspolne, bezSierot } from '../../src/firma.js'
import { firma } from '../../src/firmy/alejka.js'
import { bukiet, wieniec, kosz, roza, piwonia, gerbera, rumianek, tulipan } from '../../src/firmy/alejka-kwiaty.js'

const $ = (s) => document.querySelector(s)
// słowo, tło, tekst, opis, początek maila, rysunek
const SLOWA = [
  ['Tak', '#f7bfc6', '#4a0f22', 'Bukiet ślubny, wystrój kościoła i sali, dekoracja samochodu, kosze i bukiety dla rodziców. Wszystko omówimy na konsultacji.', 'planujemy ślub i chcemy porozmawiać o kwiatach.', () => bukiet({ kwiaty: [roza('#fffaf4'), piwonia('#fbdcdc'), roza('#fdeee4')], papier: '#ffffff', wstazka: '#c4506c' })],
  ['Kocham', '#c3123c', '#ffe3e0', 'Bukiet na rocznicę albo bez okazji.', 'chcę zamówić bukiet dla bliskiej osoby.', () => bukiet({ kwiaty: [roza('#ff4d63'), roza('#ff7a86'), piwonia('#ffb3bd')], papier: '#ffe3e0', wstazka: '#7a0322' })],
  ['Dziękuję', '#ffc928', '#40240a', 'Bukiet, kosz albo kwiat w doniczce.', 'chcę podziękować komuś kwiatami.', () => kosz({ kwiaty: [gerbera('#ff6a2b'), rumianek(), roza('#ffe9b0'), gerbera('#e8304f')], wstazka: '#e8304f' })],
  ['Przepraszam', '#a9cdf2', '#10264d', 'Bukiety na przeprosiny też układamy.', 'chcę kogoś przeprosić i szukam bukietu.', () => bukiet({ kwiaty: [tulipan('#ffcf33'), tulipan('#fff3d6'), rumianek()], papier: '#ffffff', wstazka: '#274c9b' })],
  ['Sto lat', '#ff7d4d', '#3d0f06', 'Bukiet, kosz albo pamiątka na imieniny i urodziny.', 'szukam kwiatów na imieniny lub urodziny.', () => bukiet({ kwiaty: [gerbera('#ffd23f'), piwonia('#ff9fc0'), gerbera('#d9184a'), rumianek()], papier: '#fff0d6', wstazka: '#d9184a' })],
  ['Żegnaj', '#20362d', '#efece1', 'Wieniec lub wiązanka, dekoracja trumny i urny, wystrój kaplicy, kompozycja na grób.', 'proszę o kontakt w sprawie kwiatów na pogrzeb.', () => wieniec({ kwiaty: [roza('#ffffff'), rumianek(), piwonia('#f3eee0')], zielen: '#5d8f74' })],
]
$('[data-lista]').innerHTML = SLOWA.map(([s], i) => `<button type="button" data-nr="${i}">${s}</button>`).join('')
const guziki = [...document.querySelectorAll('[data-nr]')]
function powiedz(i) {
  const [s, tlo, tusz, opis, mail, rysunek] = SLOWA[i], r = document.documentElement.style
  r.setProperty('--tlo', tlo); r.setProperty('--tusz', tusz); r.setProperty('--akcent', tusz); r.setProperty('--na-akcencie', tlo)
  guziki.forEach((g, j) => g.setAttribute('aria-pressed', i === j))
  const o = $('[data-obraz]'); o.innerHTML = `<g class="rosnie">${rysunek()}</g>`
  $('[data-opis]').innerHTML = bezSierot(opis)
  $('[data-napisz]').href = `mailto:${firma.email}?subject=${encodeURIComponent(`Kwiaty: ${s}`)}&body=${encodeURIComponent(`Dzień dobry, ${mail}\n\nTermin:\nMój telefon:\n`)}`
}
guziki.forEach((g, i) => g.addEventListener('click', () => powiedz(i)))
powiedz(0)
wspolne(firma)
