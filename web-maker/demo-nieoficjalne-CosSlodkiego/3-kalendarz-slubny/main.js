import { wspolne, kopiuj } from '../../src/firma.js'
import { firma } from '../../src/firmy/cos.js'
import { tort } from '../../src/firmy/cos-tort.js'

const $ = (s) => document.querySelector(s)
$('[data-tort]').innerHTML = tort({ kolory: ['#fbf7f2', '#fbf7f2', '#fbf7f2', '#fbf7f2'], ozdoba: 'kwiaty', h0: 138, w0: 380, patera: '#e9e3dc' })
const ROK = 2027, M = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień']
const soboty = (m) => { const w = []; for (let d = 1; d <= new Date(ROK, m + 1, 0).getDate(); d++) if (new Date(ROK, m, d).getDay() === 6) w.push(d); return w }
const iso = (m, d) => `${ROK}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
$('[data-miesiace]').innerHTML = M.map((nazwa, m) => `<div><h3>${nazwa}</h3><div role="group" aria-label="${nazwa}, soboty">${soboty(m).map((d) => `<button type="button" aria-pressed="false" data-dzien="${iso(m, d)}">${d}</button>`).join('')}</div></div>`).join('')
wspolne(firma)

const DNI = { 0: 'w niedzielę', 1: 'w poniedziałek', 2: 'we wtorek', 3: 'w środę', 4: 'w czwartek', 5: 'w piątek', 6: 'w sobotę' }
function wybierz(data) {
  if (!/^2027-/.test(data)) return
  const [r, m, d] = data.split('-').map(Number), dzien = new Date(r, m - 1, d)
  const pelna = dzien.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' }).replace(' ', '\u00a0')
  document.querySelectorAll('[data-dzien]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.dzien === data))
  $('[data-data]').textContent = dzien.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long' })
  $('[data-tekst]').textContent = `Dzień dobry! Bierzemy ślub ${DNI[dzien.getDay()]}, ${pelna}. Czy macie wolny termin na tort weselny?`
  $('[data-akcje]').hidden = false; $('#bilet').classList.add('wybrany')
}
$('[data-miesiace]').addEventListener('click', (e) => { const b = e.target.closest('[data-dzien]'); if (b) { $('#inny').value = ''; wybierz(b.dataset.dzien) } })
$('#inny').addEventListener('change', (e) => wybierz(e.target.value))
$('[data-kopiuj]').addEventListener('click', (e) => kopiuj(e.currentTarget, $('[data-tekst]').textContent))
