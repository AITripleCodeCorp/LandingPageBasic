import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, rozmiary, szczeniak, koty } from '../../src/firmy/piekna.js'
import { pies, szczenie } from '../../src/firmy/piekna-psy.js'

const $ = (s) => document.querySelector(s)
$('[data-szczenie]').innerHTML = `<ellipse cx="42" cy="2" rx="82" ry="8" fill="#f2dfa6"/>${pies(szczenie)}`
const KROKI = ['Oswajam z salonem', 'Delikatnie kąpię', 'Suszę na niskim biegu', 'Ostrożnie czeszę i delikatnie strzygę', 'Obcinam pazurki albo tylko oswajam z obcinaczką', 'Czyszczę uszy', 'Daję przysmaki']
const lapka = '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 29c10 0 18 9 18 17 0 7-7 9-18 9s-18-2-18-9c0-8 8-17 18-17z"/><ellipse cx="10" cy="27" rx="6" ry="8.5"/><ellipse cx="23" cy="14" rx="6.5" ry="9.5"/><ellipse cx="38" cy="14" rx="6.5" ry="9.5"/><ellipse cx="50" cy="27" rx="6" ry="8.5"/></svg>'
$('[data-kroki]').innerHTML = KROKI.map((k) => `<li><span class="lapki">${lapka}${lapka}</span><b>${bezSierot(k)}</b></li>`).join('')
$('[data-szczeniak]').innerHTML = szczeniak.map(([w, zl], i) => `<div><dt>${w.replace(' kg', '&nbsp;kg')}</dt><dd>od ${zl}&nbsp;zł</dd></div>`).join('')
const RODZAJE = ['Strzyżenie', 'Trymowanie', 'Wyczesywanie']
$('[data-tabela]').innerHTML = `<thead><tr><th scope="col">Pies</th>${RODZAJE.map((r) => `<th scope="col">${r}</th>`).join('')}</tr></thead><tbody>${rozmiary.map((r) => `<tr><th scope="row">${r.waga.replace(" kg", "&nbsp;kg")}</th>${RODZAJE.map((n) => { const z = r.zabiegi.find((x) => x.nazwa === n); return `<td>${z ? `${z.ceny[0]}&nbsp;zł` : '<span aria-label="brak">–</span>'}</td>` }).join('')}</tr>`).join('')}</tbody><tbody>${koty.map(([n, zl]) => `<tr><th scope="row">${n}</th><td colspan="3">grooming od ${zl}&nbsp;zł</td></tr>`).join('')}</tbody>`
wspolne(firma)

// Łapki pojawiają się po kolei, gdy krok wjeżdża na ekran
const io = new IntersectionObserver((w) => w.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('byl'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -18% 0px' })
document.querySelectorAll('[data-kroki] li').forEach((l) => io.observe(l))
