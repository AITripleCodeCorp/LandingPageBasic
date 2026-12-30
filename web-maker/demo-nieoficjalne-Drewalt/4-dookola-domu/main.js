import { wspolne } from '../../src/firma.js'
import { $, $$, bezRuchu, menu, typografia } from '../../src/strona.js'
import { firma } from '../../src/firmy/drewalt.js'

// Miejsca przystanków na planie 168×168, w kolejności sekcji
const PLAN = [[34, 134], [84, 124], [126, 84], [146, 54], [114, 22], [48, 26]]
const SCIEZKA = 'M34 134C52 136 66 126 84 124S122 112 126 84S150 70 146 54S134 24 114 22S66 20 48 26'
const przystanki = $$('[data-przystanek]').map((s) => ({ s, id: s.id, nazwa: s.dataset.przystanek }))

const spacer = $('[data-spacer]')
spacer.insertAdjacentHTML('afterbegin', `
  <nav class="pasek" aria-label="Przystanki"><b data-gdzie>${przystanki[0].nazwa}</b>${przystanki.map((p) => `<a href="#${p.id}" aria-label="${p.nazwa}"></a>`).join('')}</nav>
  <nav class="plan" aria-label="Plan spaceru"><svg viewBox="0 0 168 168"><path class="trawa" d="M4 4h160v160H4z"/><path class="kostka" d="M22 104h26v60H22zM76 106h16v58H76z"/><path class="deski" d="M110 58h26v36h-26z"/><path class="dom" d="M52 46h58v60H52z"/><path class="kalenica" d="M52 76h58"/><path class="sciezka" d="${SCIEZKA}"/>
  ${przystanki.map((p, i) => `<a href="#${p.id}" aria-label="${p.nazwa}"><circle class="pole" cx="${PLAN[i][0]}" cy="${PLAN[i][1]}" r="14"/><circle class="punkt" cx="${PLAN[i][0]}" cy="${PLAN[i][1]}" r="5"/></a>`).join('')}<circle class="kropka" r="8"/></svg><p data-gdzie aria-hidden="true"></p></nav>`)

const plan = $('.plan'), sciezka = $('.sciezka', plan), kropka = $('.kropka', plan), dl = sciezka.getTotalLength()
const MIEJSCA = PLAN.map(([x, y]) => { let naj = 0, d = 1e9; for (let l = 0; l <= dl; l += 1) { const p = sciezka.getPointAtLength(l), q = (p.x - x) ** 2 + (p.y - y) ** 2; if (q < d) { d = q; naj = l } } return naj })
let gdzie = MIEJSCA[0], teraz = -1, klatka
const postaw = (l) => { gdzie = l; const p = sciezka.getPointAtLength(l); kropka.setAttribute('cx', p.x); kropka.setAttribute('cy', p.y) }
function idz(n) {
  if (n === teraz) return
  teraz = n
  $$('[data-gdzie]').forEach((g) => { g.textContent = przystanki[n].nazwa })
  $$('.pasek a, .plan a').forEach((a) => { if (a.getAttribute('href') === `#${przystanki[n].id}`) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current') })
  cancelAnimationFrame(klatka)
  const z = gdzie, cel = MIEJSCA[n], t0 = performance.now()
  if (bezRuchu.matches) return postaw(cel)
  const krok = (t) => { const k = Math.min(1, (t - t0) / 500), e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; postaw(z + (cel - z) * e); if (k < 1) klatka = requestAnimationFrame(krok) }
  klatka = requestAnimationFrame(krok)
}
postaw(gdzie); idz(0)
const o = new IntersectionObserver((w) => w.forEach((e) => { if (e.isIntersecting) idz(przystanki.findIndex((p) => p.s === e.target)) }), { rootMargin: '-50% 0px -50% 0px' })
przystanki.forEach((p) => o.observe(p.s))
// Plan stoi w rogu, dopóki spacer sięga dołu okna, więc nie wchodzi na następną sekcję
new IntersectionObserver(([e]) => { plan.classList.toggle('widac', e.isIntersecting); if (!e.isIntersecting && e.boundingClientRect.top > 0) idz(0) }, { rootMargin: '-96% 0px -4% 0px' }).observe(spacer)

// Wybór miejsc składa zdanie i treść maila, nic nie wysyła
const pole = $('[data-miejsca]'), zdanie = $('[data-zdanie]'), mail = $('[data-mail]')
pole.innerHTML = przystanki.map((p) => `<button type="button" aria-pressed="false">${p.nazwa}</button>`).join('')
const PUSTE = zdanie.textContent
const zloz = () => {
  const w = $$('[aria-pressed=true]', pole).map((b) => b.textContent.toLowerCase())
  zdanie.textContent = w.length ? `Chcę porozmawiać o: ${w.join(', ')}.` : PUSTE
  mail.href = `mailto:${firma.email}?subject=${encodeURIComponent('Konstrukcja z drewna')}&body=${encodeURIComponent(`Dzień dobry,\n\n${zdanie.textContent.replace(/\u00a0/g, ' ')}\n`)}`
}
pole.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); zloz() } })
zloz()

wspolne(firma, { pasek: false })
menu(); typografia()
