import { nieba, dodatkowo, opinie } from '../../src/niebo.js'
import { pasekOpinii } from '../../src/pasek-opinii.js'
const $ = (s) => document.querySelector(s)
const bon = $('[data-bon]')
const cena = { 60: 150, 90: 200 }

// Lista usług, które kosztują dokładnie tyle, ile wart jest voucher
function uslugi() {
  const min = Number(bon.elements.wartosc.value)
  const stara = bon.elements.usluga.value
  bon.elements.usluga.innerHTML = nieba.map((n) => {
    const pasuja = n.uslugi.filter((u) => u.ceny.some(([m, c]) => m === min && c === cena[min]))
    return pasuja.length ? `<optgroup label="${n.nazwa}">${pasuja.map((u) => `<option>${u.nazwa}</option>`).join('')}</optgroup>` : ''
  }).join('')
  if ([...bon.elements.usluga.options].some((o) => o.value === stara)) bon.elements.usluga.value = stara
}
function dla() { const v = bon.elements.dla.value.trim(); $('[data-dla]').textContent = v ? `Dla: ${v}` : 'Dla kogoś bliskiego' }
bon.addEventListener('change', (e) => { if (e.target.name === 'wartosc') uslugi() })
bon.addEventListener('input', (e) => { if (e.target.name === 'dla') dla() })
bon.addEventListener('submit', (e) => e.preventDefault())
uslugi(); dla()

$('[data-menu]').innerHTML = [...nieba, { nazwa: 'Dodatkowo', uslugi: [dodatkowo] }].map((n) => `
  <section><h3>${n.nazwa}</h3><ul>${n.uslugi.map((u) => `<li><span>${u.nazwa}</span>${u.ceny.map(([m, c]) => `<span class="c">${m} min<b>${c} zł</b></span>`).join('')}</li>`).join('')}</ul></section>`).join('')

pasekOpinii($('#opinie'), opinie, { predkosc: 30 })
