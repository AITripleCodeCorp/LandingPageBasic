import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia, wejscia } from '../../src/strona.js'
import { firma, uslugi as u } from '../../src/firmy/filbud.js'

const GRUPY = [
  ['Ściany', [u.malowanie, u.gladzie, u.tapety]],
  ['Sufity i zabudowa', [u.sufity, u.zabudowa]],
  ['Podłogi', [u.panele, u.wylewki]],
  ['Łazienki i kuchnie', [u.lazienki, u.instalacje]],
]
$('[data-grupy]').innerHTML = GRUPY.map(([n, l], i) => `<details${i ? '' : ' open'}><summary><h3>${n}</h3></summary><ul>${l.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul></details>`).join('')

// Na komputerze wszystkie grupy są otwarte, na telefonie rozwijane
const wasko = matchMedia('(max-width: 900px)'), grupy = $$('.grupy details')
const ustaw = () => grupy.forEach((d, i) => { d.open = !wasko.matches || !i; $('summary', d).tabIndex = wasko.matches ? 0 : -1 })
wasko.addEventListener('change', ustaw); ustaw()
$('.grupy').addEventListener('click', (e) => { if (!wasko.matches && e.target.closest('summary')) e.preventDefault() })

wspolne(firma, { pasek: false })
menu(); powieksz(); typografia(); wejscia('.odslon', 0.05)
