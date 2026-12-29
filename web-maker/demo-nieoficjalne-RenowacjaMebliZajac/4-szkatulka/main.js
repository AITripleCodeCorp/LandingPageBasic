import { wspolne, bezSierot } from '../../src/firma.js'
import { firma } from '../../src/firmy/zajac.js'
import { rozeta, sloje, piramida, male } from '../../src/firmy/zajac-meble.js'

const $ = (s) => document.querySelector(s)
// Przegródka: [podpis, zdanie na wieku, rysunek 160 x 120]
const W = [
  ['Politura', 'Politurowanie', 'Wykańczam meble politurą na połysk.', `<path d="M40 70q-6-34 34-38 46-4 48 34-2 32-42 32T40 70z" fill="#efe3cc"/><path d="M46 78q34 16 74-6-6 26-40 26-28 0-34-20z" fill="#b8431a"/><path d="M62 36q-8-20 16-22 26-2 20 20-18-8-36 2z" fill="#d9c8a8"/><path d="M60 38q18-8 36 0" stroke="#8a7350" stroke-width="5" fill="none"/>`],
  ['Wosk', 'Woskowanie', 'Woskuję drewno, gdy ma zostać ciepłe i matowe.', `<ellipse cx="80" cy="76" rx="52" ry="24" fill="#a97a2c"/><path d="M28 60v16h104V60z" fill="#a97a2c"/><ellipse cx="80" cy="60" rx="52" ry="24" fill="#d9a441"/><ellipse cx="80" cy="60" rx="43" ry="18" fill="#f6d98a"/><path d="M56 62q20-14 44-4" stroke="#d9b455" stroke-width="7" stroke-linecap="round" fill="none"/>`],
  ['Fornir', 'Fornirowanie', 'Kładę fornir i uzupełniam ubytki w okleinach.', `<g transform="rotate(-7 80 60)"><path fill="#a35a2a" d="M24 22h100v76H24z"/><svg x="24" y="22" width="100" height="76" viewBox="0 0 100 76"><g fill="none" stroke="#5a2b12">${piramida(50, 76, 116, 72, 10, 4)}</g></svg><path d="M124 22q18 2 18 14v62h-18z" fill="#d9a566"/><path d="M124 22q12 4 10 20v56h-10z" fill="#7a3d18"/></g>`],
  ['Rzeźbienie', 'Brakujące elementy', 'Dorabiam to, czego brakuje, także elementy rzeźbione.', `<g fill="#c07a3e" transform="translate(0 2)">${rozeta(80, 58, 48).replace('class="jasne"', 'fill="#7a3d18"')}</g>`],
  ['Ubytki', 'Ubytki', 'Uzupełniam ubytki w drewnie i okleinach.', `<path d="M22 34h116v52H22z" fill="#b87440"/><g fill="none" stroke="#7a431c">${sloje(22, 34, 116, 52, 6, 3)}</g><path d="M66 34l22 0 10 18-12 16-22-4-6-16z" fill="#35256b"/><path d="M78 6l22 0 10 18-12 16-22-4-6-16z" fill="#e3b378" stroke="#7a431c" stroke-width="2"/>`],
  ['Owady', 'Owady w drewnie', 'Zwalczam owady żerujące w drewnie.', `<g transform="rotate(-24 80 60)"><path d="M56 40l-14-14M76 36l-4-18M96 38l10-16M56 80l-14 14M76 84l-4 18M96 82l10 16M122 54l18-12M122 66l18 12" stroke="#e8c27a" stroke-width="5" stroke-linecap="round"/><ellipse cx="78" cy="60" rx="38" ry="25" fill="#e8c27a"/><path d="M40 60h70" stroke="#5a3a12" stroke-width="3"/><circle cx="116" cy="60" r="14" fill="#5a3a12"/><path d="M104 38q10 22 0 44" stroke="#5a3a12" stroke-width="4" fill="none"/></g>`],
  ['Na zamówienie', 'Małe meble na zamówienie', 'Ramy luster, szafki i szkatułki w historycznych stylach.', `<svg x="28" y="2" width="104" height="116" viewBox="0 0 200 224">${male.rama}</svg>`],
]
$('[data-przegrodki]').innerHTML = W.map(([p, , , r], i) => `<li><button type="button" aria-pressed="false" data-nr="${i}"><svg viewBox="0 0 160 120" aria-hidden="true">${r}</svg>${p}</button></li>`).join('')
  + `<li><a href="${firma.cta.href}"><svg viewBox="0 0 160 120" aria-hidden="true"><g transform="rotate(-18 80 60)" fill="none" stroke="#f0c25a" stroke-width="11"><circle cx="46" cy="60" r="21"/><path d="M67 60h66M112 60v22M130 60v18"/></g></svg>${firma.telefon.replace(/ /g, '&nbsp;')}</a></li>`
$('[data-wierzch]').innerHTML = `<svg viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid slice"><path fill="#8a3f1c" d="M0 0h1000v420H0z"/><g fill="none" stroke="#5c2409" opacity=".6">${[0, 1, 2, 3].map((i) => `<svg x="${i * 250}" width="250" height="420" viewBox="0 0 250 420">${piramida(125, 420, 330, 420, 20, i % 2 + 5)}</svg>`).join('')}</g><path d="M34 34h932v352H34z" fill="none" stroke="#f0c25a" stroke-width="6"/><path d="M500 60l190 150-190 150-190-150z" fill="#e3b378"/><g fill="#6b2c0f">${rozeta(500, 210, 104).replace('class="jasne"', 'fill="#e3b378"')}</g></svg>`
wspolne(firma)

const szkatulka = $('[data-szkatulka]'), klucz = $('[data-klucz]'), napis = $('[data-napis]'), poczatek = napis.innerHTML
const wybor = [...document.querySelectorAll('[data-nr]')]
wybor.forEach((b) => b.addEventListener('click', () => {
  const tak = b.getAttribute('aria-pressed') !== 'true'
  wybor.forEach((x) => x.setAttribute('aria-pressed', x === b && tak))
  const [, tytul, zdanie] = W[b.dataset.nr]
  napis.innerHTML = tak ? `<h2>${bezSierot(tytul)}</h2><p>${bezSierot(zdanie)}</p>` : poczatek
}))
const otworz = (tak) => { szkatulka.classList.toggle('zamknieta', !tak); klucz.setAttribute('aria-pressed', tak); klucz.textContent = tak ? 'Zamknij szkatułkę' : 'Otwórz szkatułkę'; $('[data-przegrodki]').inert = !tak }
klucz.addEventListener('click', () => otworz(szkatulka.classList.contains('zamknieta')))
// Na początku szkatułka jest zamknięta i sama się otwiera
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { otworz(false); setTimeout(() => otworz(true), 450) }
