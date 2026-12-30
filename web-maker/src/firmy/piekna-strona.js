// Wspólne dla wersji 2, 3 i 4 salonu Piękna i Bestia: ceny z danych i pasek z przyciskiem na telefonie.
import { cenaOd, koty, szczeniak } from './piekna.js'
import { $, $$ } from '../strona.js'

export const od = (zl) => `od&nbsp;${zl}&nbsp;zł`

/** [data-od="Strzyżenie"] najniższa cena, [data-koty] i [data-szczeniak] krótkie cenniki */
export function ceny() {
  $$('[data-od]').forEach((e) => { e.innerHTML = od(cenaOd(e.dataset.od)) })
  $$('[data-koty]').forEach((e) => { e.innerHTML = koty.map(([n, zl, czas]) => `<li><span>${n}<small>${czas}</small></span><b>${od(zl)}</b></li>`).join('') })
  $$('[data-szczeniak]').forEach((e) => { e.innerHTML = szczeniak.map(([n, zl]) => `<li><span>Szczeniak ${n}</span><b>${od(zl)}</b></li>`).join('') })
}

/** Pasek na dole telefonu chowa się na starcie i w kontakcie, bo tam przycisk już jest */
export function pasek() {
  const p = $('.pasek-dol'), widac = new Set()
  const o = new IntersectionObserver((w) => { w.forEach((e) => widac[e.isIntersecting ? 'add' : 'delete'](e.target)); p.classList.toggle('schowany', widac.size > 0) })
  ;[$('#start'), $('#kontakt'), $('.stopka')].forEach((e) => o.observe(e))
}
