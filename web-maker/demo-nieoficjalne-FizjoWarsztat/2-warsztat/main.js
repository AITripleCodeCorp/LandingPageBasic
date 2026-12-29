import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi, obszary } from '../../src/firmy/tryba.js'

const $ = (s) => document.querySelector(s)
$('[data-metki]').innerHTML = uslugi.map(([nazwa, zl]) => `<li><b>${zl}&nbsp;zł</b>${nazwa}</li>`).join('')
$('[data-karta]').innerHTML = obszary.map((o) => `<fieldset><legend>${o.nazwa}</legend>${o.lista.map((t) => `<label><input type="checkbox" value="${t}"><span>${bezSierot(t)}</span></label>`).join('')}</fieldset>`).join('')
wspolne(firma)

const tekst = $('[data-tekst]')
function napisz() {
  const co = [...document.querySelectorAll('[data-karta] input:checked')].map((i) => i.value)
  tekst.value = `Dzień dobry, chcę umówić wizytę w Fizjo-Warsztacie.${co.length ? ` Chodzi o: ${co.join(', ')}.` : ''} Jakie są wolne terminy?`
}
$('[data-karta]').addEventListener('change', napisz)
$('[data-kopiuj]').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(tekst.value) } catch { tekst.select(); document.execCommand('copy') }
  $('[data-info]').textContent = 'Skopiowane. Wklej ją w wiadomości na Facebooku.'
})
napisz()
