import { nieba, dodatkowo, opinie } from '../../src/niebo.js'
import { pasekOpinii } from '../../src/pasek-opinii.js'
const $ = (s) => document.querySelector(s)
const ile = (n) => `${n} ${n < 5 ? 'zabiegi' : 'zabiegów'}`
const wiersz = (u) => `<li><span>${u.nazwa}</span><span class="ceny">${u.ceny.map(([m, c]) => `<span><b>${c} zł</b> ${m} min</span>`).join('')}</span></li>`

$('[data-nieba]').innerHTML = nieba.map((n) => `
  <details name="niebo" class="n${n.nr}">
    <summary><span class="nr">${n.nr}</span><span class="nazwa">${n.nazwa}</span><span class="ile">${ile(n.uslugi.length)}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary>
    <ul>${n.uslugi.map(wiersz).join('')}${n.nr === 1 ? wiersz(dodatkowo) : ''}</ul>
  </details>`).join('')

pasekOpinii($('#opinie'), opinie)
