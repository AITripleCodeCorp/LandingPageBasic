import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, obszary, dzieci, metody } from '../../src/firmy/rostek.js'

// Przełącznik działa w samym CSS (body:has(#maly:checked)), tu tylko wstawiamy treść
const lista = (t) => t.map((x) => `<li>${bezSierot(x)}</li>`).join('')
document.querySelector('[data-duzi]').innerHTML = lista(obszary.flatMap((o) => o.lista))
document.querySelector('[data-mali]').innerHTML = lista(dzieci)
document.querySelector('[data-metody]').textContent = metody.join(', ')
wspolne(firma)
