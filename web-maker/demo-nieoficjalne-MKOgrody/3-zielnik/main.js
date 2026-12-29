import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/mk.js'
import { ROSLINY } from '../../src/firmy/mk-rysunki.js'

const KARTY = [['trawa', 'Życica trwała', 'Lolium perenne', 'koszenie'], ['jablon', 'Jabłoń domowa', 'Malus domestica', 'drzewa'], ['hortensja', 'Hortensja bukietowa', 'Hydrangea paniculata', 'sadzenie'], ['klon', 'Klon zwyczajny', 'Acer platanoides', 'porzadek']]
document.querySelector('[data-karty]').innerHTML = KARTY.map(([r, nazwa, lac, u]) => `<article><svg viewBox="0 0 400 520" aria-hidden="true">${ROSLINY[r]()}<path class="tasma" d="M${{ jablon: 62 }[r] ?? 150} ${{ klon: 452, jablon: 470 }[r] ?? 474}l104-12 3 24-104 12Z"/></svg><div class="etykieta"><p>${nazwa}, <i lang="la">${lac}</i></p><h2>${bezSierot(uslugi[u][0])}</h2><p>${bezSierot(uslugi[u][1])}</p></div></article>`).join('')
wspolne(firma)
