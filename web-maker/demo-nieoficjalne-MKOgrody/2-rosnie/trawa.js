// Trawa na canvasie: wyrasta, gdy wejdzie na ekran, lekko się kołysze i odchyla od kursora albo palca.
// Dolna krawędź ma kolor następnej sekcji (ostatni z data-kolory). Przy ograniczonym ruchu stoi od razu w pełnej wysokości.
import { bezRuchu } from '../../src/strona.js'

export function trawa(c) {
  const g = c.getContext('2d'), kolory = c.dataset.kolory.split(' ')
  let zdzbla = [], w = 0, h = 0, wzrost = 0, widac = false, klatka = 0, poprz = 0, mysz = -999
  const uloz = () => {
    const d = Math.min(devicePixelRatio || 1, 2)
    w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0)
    // Od najdalszych (jasne, wysokie) do najbliższych (ciemne, niskie)
    zdzbla = kolory.flatMap((kolor, r) => Array.from({ length: Math.round(w / 6) }, () => ({ kolor, x: Math.random() * (w + 20) - 10, dl: h * (0.86 - r * 0.2) * (0.55 + Math.random() * 0.45), gr: 4 + Math.random() * 5, faza: Math.random() * 6.3, start: Math.random() * 0.45, pochyl: (Math.random() - 0.5) * 34 })))
  }
  const rysuj = (t) => {
    g.clearRect(0, 0, w, h)
    for (const z of zdzbla) {
      const p = Math.min(1, Math.max(0, (wzrost - z.start) / 0.55)), k = 1 - (1 - p) ** 3, dl = z.dl * k
      const od = z.x - mysz, odchyl = Math.abs(od) < 130 ? Math.sign(od) * (130 - Math.abs(od)) * 0.35 : 0
      const x = z.x + (z.pochyl + Math.sin(t / 1100 + z.faza + z.x / 170) * 7 + odchyl) * k, y = h - dl
      g.fillStyle = z.kolor; g.beginPath(); g.moveTo(z.x - z.gr / 2, h)
      g.quadraticCurveTo(z.x - z.gr / 2, h - dl * 0.55, x, y); g.quadraticCurveTo(z.x + z.gr / 2, h - dl * 0.55, z.x + z.gr / 2, h); g.fill()
    }
  }
  const krok = (t) => {
    wzrost = Math.min(1, wzrost + Math.min(50, t - (poprz || t)) / 2200); poprz = t
    rysuj(t); klatka = widac ? requestAnimationFrame(krok) : 0
  }
  const stan = () => {
    cancelAnimationFrame(klatka); klatka = 0; poprz = 0
    if (bezRuchu.matches) { wzrost = 1; rysuj(0) } else if (widac) klatka = requestAnimationFrame(krok)
  }
  let szer = 0
  new ResizeObserver(() => { if (c.clientWidth !== szer) { szer = c.clientWidth; uloz(); rysuj(0) } }).observe(c)
  new IntersectionObserver(([e]) => { widac = e.isIntersecting; stan() }, { threshold: 0.15 }).observe(c)
  bezRuchu.addEventListener('change', stan)
  addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); mysz = e.clientY > r.top - 60 && e.clientY < r.bottom + 40 ? e.clientX - r.left : -999 }, { passive: true })
}
