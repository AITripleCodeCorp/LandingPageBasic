import { wspolne, bezSierot, kopiuj } from '../../src/firma.js'
import { firma, uslugi, maszyny } from '../../src/firmy/gardens.js'

const $ = (s) => document.querySelector(s)
/** Prace, przy których warto podać powierzchnię, i wartość na start w m² */
const METRY = { siew: 200, rolka: 200, tarasy: 25, podjazd: 40, krety: 200 }
const wybrane = new Map([['rolka', 200], ['nawadnianie', null], ['tarasy', 25]])
$('[data-prace]').innerHTML = Object.entries(uslugi).map(([k, [n]]) => `<button type="button" data-k="${k}">${bezSierot(n)}</button>`).join('')
$('[data-maszyny]').innerHTML = maszyny.map((m) => `<li>${m}</li>`).join('')
wspolne(firma)

const tekst = () => `Dzień dobry! Proszę o bezpłatny kosztorys:\n${[...wybrane].map(([k, m]) => `- ${uslugi[k][0]}${m ? `, około ${m} m²` : ''}`).join('\n')}\n\nMiejscowość i telefon: `
function odswiez() {
  $('[data-mail]').href = `mailto:${firma.email}?subject=${encodeURIComponent('Kosztorys ogrodu')}&body=${encodeURIComponent(tekst())}`
}
function pokaz() {
  document.querySelectorAll('[data-prace] button').forEach((b) => b.setAttribute('aria-pressed', wybrane.has(b.dataset.k)))
  $('[data-lista]').innerHTML = [...wybrane].map(([k, m]) => `<li><div><b>${bezSierot(uslugi[k][0])}</b><span>${bezSierot(uslugi[k][1])}</span></div>${k in METRY ? `<label><input type="number" inputmode="numeric" min="1" max="99999" value="${m}" data-m="${k}" aria-label="${uslugi[k][0]}, powierzchnia w metrach kwadratowych">m²</label>` : ''}</li>`).join('')
  $('[data-pusto]').hidden = wybrane.size > 0; $('.akcje').hidden = !wybrane.size; odswiez()
}
$('[data-prace]').addEventListener('click', (e) => { const k = e.target.closest('button')?.dataset.k; if (!k) return; if (wybrane.has(k)) wybrane.delete(k); else wybrane.set(k, METRY[k] ?? null); pokaz() })
$('[data-lista]').addEventListener('input', (e) => { wybrane.set(e.target.dataset.m, Math.max(0, Math.round(+e.target.value)) || null); odswiez() })
$('[data-kopiuj]').addEventListener('click', (e) => kopiuj(e.target, tekst()))
pokaz()
