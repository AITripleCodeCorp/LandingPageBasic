import { wspolne, kopiuj } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, PRACE, FOTO, OPINIE, OTWARTE, img, duze, src } from '../../src/mk/dane.js'

// Co klient może zaznaczyć: [napis, zdjęcie, tekst do SMS-a]
const CO = [['Nowy ogród', 'brzozy', 'założenie ogrodu'], ['Trawnik', 'niwaki', 'trawnik'], ['Sadzenie', 'sadzenie', 'sadzenie roślin'], ['Rabata', 'rabata', 'rabatę'], ['Przycinanie', 'zywoplot', 'przycinanie'], ['Równanie terenu', 'koparka', 'równanie terenu']]
const ILE = ['Mały', 'Średni', 'Duży']
$('.co').insertAdjacentHTML('beforeend', CO.map(([n, z], i) => `<label><input type="checkbox" name="co" value="${i}"${i < 1 ? ' checked' : ''}>${img(z, '', '')}<span>${n}</span></label>`).join(''))
$('.ile').insertAdjacentHTML('beforeend', ILE.map((n, i) => `<label><input type="radio" name="ile" value="${i}"${i === 1 ? ' checked' : ''}><span>${n}</span></label>`).join(''))
const form = $('form')
const lacz = (l) => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} i ${l.at(-1)}`
const tresc = () => {
  const co = $$('[name=co]:checked').map((c) => CO[c.value]), gdzie = form.gdzie.value.trim()
  if (co[0]) $('.tlo').src = src(co.at(-1)[1])
  return `Dzień dobry, chcę zapytać o ${co.length ? lacz(co.map((c) => c[2])) : 'pracę w ogrodzie'}. Teren: ${ILE[form.ile.value].toLowerCase()}.${gdzie ? ` Miejsce: ${gdzie}.` : ''} Kiedy możemy porozmawiać?`
}
const odswiez = () => { const t = tresc(); $('.dymek').textContent = t; $('[data-sms]').href = `sms:+48535051119?&body=${encodeURIComponent(t)}` }
form.addEventListener('input', odswiez); form.addEventListener('submit', (e) => e.preventDefault())
$('[data-kopiuj]').addEventListener('click', (e) => kopiuj(e.currentTarget, $('.dymek').textContent))
odswiez()

// Czy teraz ktoś odbierze: godziny z Map Google, zawsze według czasu w Polsce
const teraz = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Warsaw', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((p) => [p.type, p.value]))
const dzien = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(teraz.weekday), min = +teraz.hour * 60 + +teraz.minute
const godz = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`
const [od, zamk] = OTWARTE[dzien]
$('.czynne').textContent = min >= od && min < zamk ? `Teraz pracujemy, dziś do ${godz(zamk)}.` : min < od ? `Dziś zaczynamy o ${godz(od)}. SMS możesz wysłać już teraz.` : `Jutro zaczynamy o ${godz(OTWARTE[(dzien + 1) % 7][0])}. SMS możesz wysłać już teraz.`
$('.siatka').innerHTML = FOTO.map(([n, p]) => `<figure>${duze(n, p)}<figcaption>${p}</figcaption></figure>`).join('')
$('.cytaty').innerHTML = OPINIE.map(([c, a]) => `<blockquote><p>„${c}”</p><footer>${a}</footer></blockquote>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
