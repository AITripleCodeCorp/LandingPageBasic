// Wspólne dla wersji z animacją: pętla, płótno 2D i postęp przewijania.
const spokojnie = matchMedia('(prefers-reduced-motion: reduce)')

/**
 * Woła klatka(czas, dt) tylko wtedy, gdy element widać. Przy ograniczonym ruchu rysuje jedną klatkę.
 * Przycisk z [data-ruch] zatrzymuje i wznawia animację.
 */
export function petla(el, klatka, przycisk = document.querySelector('[data-ruch]')) {
  let id = 0, ostatni, czas = 0, widac = false, stoi = spokojnie.matches
  const krok = (t) => { const dt = Math.min(.05, (t - (ostatni ?? t)) / 1000); ostatni = t; czas += dt; klatka(czas, dt); id = requestAnimationFrame(krok) }
  const ustaw = () => { cancelAnimationFrame(id); ostatni = undefined; if (widac && !stoi) id = requestAnimationFrame(krok); if (przycisk) przycisk.textContent = stoi ? 'Włącz animację' : 'Zatrzymaj animację' }
  new IntersectionObserver(([e]) => { widac = e.isIntersecting; ustaw() }).observe(el)
  przycisk?.addEventListener('click', () => { stoi = !stoi; ustaw() })
  klatka(0, 0); ustaw()
  return { get stoi() { return stoi }, raz: () => klatka(czas, 0) }
}

/** Płótno 2D w pikselach CSS, ostre na każdym ekranie. przyZmianie(w, h) po każdej zmianie rozmiaru */
export function plotno2d(c, przyZmianie) {
  const x = c.getContext('2d')
  const dopasuj = () => { const g = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (!w || (c.width === Math.round(w * g) && c.height === Math.round(h * g))) return; c.width = Math.round(w * g); c.height = Math.round(h * g); x.setTransform(g, 0, 0, g, 0, 0); przyZmianie?.(w, h) }
  dopasuj(); new ResizeObserver(dopasuj).observe(c)
  return x
}

/** Postęp 0–1 przewijania wysokiej sekcji z przyklejoną sceną. Woła fn od razu i przy każdym przewinięciu */
export function przewijanie(sekcja, fn) {
  let czeka = false
  const licz = () => { czeka = false; const r = sekcja.getBoundingClientRect(); fn(Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)))) }
  const popros = () => { if (!czeka) { czeka = true; requestAnimationFrame(licz) } }
  addEventListener('scroll', popros, { passive: true }); addEventListener('resize', popros); licz()
}
export const miedzy = (a, b, t) => Math.min(1, Math.max(0, (t - a) / (b - a)))
export const gladko = (t) => t * t * (3 - 2 * t)
export const los = (i) => { const x = Math.sin(i * 91.7 + 11.3) * 43758.5453; return x - Math.floor(x) }
