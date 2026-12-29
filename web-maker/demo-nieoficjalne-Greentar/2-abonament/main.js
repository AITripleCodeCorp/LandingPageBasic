import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi, pakiety } from '../../src/firmy/greentar.js'
import { RYSUNKI } from '../../src/firmy/greentar-rysunki.js'

document.querySelector('[data-uslugi]').innerHTML = Object.entries(uslugi).filter(([k]) => k !== 'pielegnacja').map(([, [a, b]]) => `<li><h3>${bezSierot(a)}</h3><p>${bezSierot(b)}</p></li>`).join('')
wspolne(firma)

const miejsce = document.querySelector('[data-pakiety]')
miejsce.innerHTML = pakiety.map((p) => `<article class="${p.id}"><h2><button type="button" aria-expanded="false" aria-controls="p-${p.id}"><small>${p.kiedy}</small>${p.nazwa}</button></h2><ul id="p-${p.id}">${p.lista.map((t) => `<li>${bezSierot(t)}</li>`).join('')}</ul><svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${RYSUNKI[p.id]()}</svg></article>`).join('')
const karty = [...miejsce.children]
const otworz = (k) => karty.forEach((x) => { x.classList.toggle('otwarta', x === k); x.querySelector('button').setAttribute('aria-expanded', x === k) })
karty.forEach((k) => k.addEventListener('click', () => otworz(k)))
otworz(karty[{ 2: 0, 3: 0, 4: 0, 5: 2, 6: 2, 7: 2, 8: 3, 9: 3, 10: 3 }[new Date().getMonth()] ?? 4]) // na start pakiet na tę porę roku
