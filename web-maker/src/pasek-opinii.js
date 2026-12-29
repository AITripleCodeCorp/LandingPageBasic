// Gwiazdki: pięć kształtów w jednym SVG, bo do pasków trafiają tylko opinie z oceną 5/5
const GWIAZDA = 'M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z'
export const gwiazdki = `<svg class="gwiazdki" viewBox="0 0 100 20" role="img" aria-label="5 na 5 gwiazdek">${[0, 20, 40, 60, 80].map((x) => `<path transform="translate(${x})" d="${GWIAZDA}"/>`).join('')}</svg>`

const KOLORY = ['#1a66c9', '#b3392f', '#1e7d43', '#7b3fb5', '#a84a06', '#00756a', '#6d4c41']
export const kartaOpinii = (o, i) => `<li class="opinia">
  <header><span class="awatar" style="--a:${KOLORY[i % KOLORY.length]}" aria-hidden="true">${o.imie[0]}</span><span class="imie">${o.imie}</span><span class="zrodlo">Booksy</span><span class="meta">${o.zabieg}, ${o.kiedy}</span></header>
  ${gwiazdki}
  <blockquote>${o.tekst}</blockquote></li>`

// Pasek opinii, który sam się przesuwa. Można go też przeciągnąć, przewinąć palcem albo zatrzymać.
// Potrzebuje w HTML: sekcji z [data-tor] (lista), [data-gwiazdki] i button[data-stop]
export function pasekOpinii(box, opinie, { predkosc = 36, kierunek = 1 } = {}) {
  const tor = box.querySelector('[data-tor]')
  const stop = box.querySelector('[data-stop]')
  const html = opinie.map(kartaOpinii).join('')
  tor.innerHTML = html + html
  box.querySelector('[data-gwiazdki]').innerHTML = gwiazdki
  const li = [...tor.children]
  li.slice(opinie.length).forEach((x) => x.setAttribute('aria-hidden', 'true'))

  let reczny = matchMedia('(prefers-reduced-motion: reduce)').matches
  let chwilowo = false, widac = false, ostatnio = 0, poz = 0, wraca
  const dlugosc = () => li[opinie.length].offsetLeft - li[0].offsetLeft
  const zawin = (x) => { const d = dlugosc(); return ((x % d) + d) % d }

  function krok(t) {
    if (!widac) return
    const dt = Math.min(t - ostatnio, 50); ostatnio = t
    if (!reczny && !chwilowo) { poz = zawin(poz + kierunek * predkosc * dt / 1000); tor.scrollLeft = poz }
    requestAnimationFrame(krok)
  }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting === widac) return
    widac = e.isIntersecting
    if (widac) { ostatnio = performance.now(); requestAnimationFrame(krok) }
  }).observe(tor)

  const pauza = () => { clearTimeout(wraca); chwilowo = true }
  const wznow = (ms) => { clearTimeout(wraca); wraca = setTimeout(() => { poz = zawin(tor.scrollLeft); chwilowo = false }, ms) }
  tor.addEventListener('mouseenter', pauza); tor.addEventListener('mouseleave', () => { if (!ciagnie) wznow(200) })
  tor.addEventListener('focus', pauza); tor.addEventListener('blur', () => wznow(200))
  tor.addEventListener('touchstart', pauza, { passive: true }); tor.addEventListener('touchend', () => wznow(2500))

  // Przeciąganie myszą, na dotyku wystarczy zwykłe przewijanie
  let ciagnie = false, x0 = 0, s0 = 0
  tor.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; ciagnie = true; pauza(); x0 = e.clientX; s0 = tor.scrollLeft; tor.setPointerCapture(e.pointerId); tor.classList.add('ciagnie') })
  tor.addEventListener('pointermove', (e) => { if (ciagnie) tor.scrollLeft = zawin(s0 - (e.clientX - x0)) })
  const pusc = () => { if (!ciagnie) return; ciagnie = false; tor.classList.remove('ciagnie'); wznow(1200) }
  tor.addEventListener('pointerup', pusc); tor.addEventListener('pointercancel', pusc)

  const opisz = () => { stop.textContent = reczny ? 'Włącz przesuwanie' : 'Zatrzymaj' }
  stop.addEventListener('click', () => { reczny = !reczny; poz = zawin(tor.scrollLeft); opisz() })
  opisz()
}
