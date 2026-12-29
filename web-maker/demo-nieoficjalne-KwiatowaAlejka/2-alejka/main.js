import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi } from '../../src/firmy/alejka.js'
import { wiadro, roza, piwonia, gerbera, rumianek, tulipan, lisc } from '../../src/firmy/alejka-kwiaty.js'

wspolne(firma)
const tablice = [...document.querySelectorAll('[data-tablica]')]
tablice.forEach((t) => { const u = uslugi[t.dataset.tablica]; if (u) t.innerHTML = `<h2>${u[0]}</h2><p>${bezSierot(u[1])}</p>` })

// Alejka w perspektywie. Jednostką jest metr: x w bok od środka, y w górę od oczu, z w głąb.
const OCZY = 1.45, KROK = .85, DLUGOSC = 30, ODLEGLOSC = 3.2
const TABLICE = [3.2, 9.2, 15.2, 21.2, DLUGOSC]
const los = (i) => { const x = Math.sin(i * 91.7 + 2) * 43758.5; return x - Math.floor(x) }
const obraz = (okno, w, h, t) => { const i = new Image(); i.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${okno}" width="${w}" height="${h}">${t}</svg>`)}`; return i }
const wiadra = [roza('#e2224c'), tulipan('#ffc21a'), piwonia('#f58aa6'), gerbera('#ff7a2e'), rumianek(), roza('#ffe9dd'), tulipan('#e8406a'), piwonia('#fff1ee'), gerbera('#f7b500'), roza('#ff9d7a')].map((k, i) => obraz('-200 -430 400 440', 720, 792, wiadro(k, i % 3 ? '#b8c4c6' : '#d99a6c', i)))
const pnacze = (x0, y0, x1, y1, ile, z) => Array.from({ length: ile }, (_, i) => { const t = ile > 1 ? i / (ile - 1) : 0, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; return `<g transform="translate(${x} ${y}) rotate(${los(i + z) * 360}) scale(.62)">${lisc(76)}</g>${i % 2 ? `<g transform="translate(${x + (los(i + z) - .5) * 26} ${y + (los(i + z + 9) - .5) * 26}) scale(${.34 + los(i + z + 4) * .3})">${[roza('#ff8fa8'), piwonia('#fff1ee'), roza('#e2224c')][i % 3]}</g>` : ''}` }).join('')
// Łuk 4 m szerokości i 3,4 m wysokości, 200 jednostek na metr
const luk = obraz('-430 -720 860 730', 1290, 1095, `<path d="M-370 0V-470Q-360-640 0-650 360-640 370-470V0" fill="none" stroke="#08261c" stroke-width="16"/>` + pnacze(-370, -10, -370, -470, 26, 1) + pnacze(370, -10, 370, -470, 26, 40) + Array.from({ length: 40 }, (_, i) => { const a = Math.PI * (1 + i / 39); return pnacze(Math.cos(a) * 370, -470 + Math.sin(a) * 178, 0, 0, 1, i) }).join(''))
const sklep = obraz('-560 -760 1120 770', 1680, 1155, `<rect x="-560" y="-760" width="1120" height="770" fill="#f7d9c4"/><path d="M-560-760H560v60H-560z" fill="#e9b99d"/><rect x="-470" y="-640" width="940" height="110" fill="#0d4a37"/><path d="M-470-500H470l30 74H-500z" fill="#fff"/>${Array.from({ length: 9 }, (_, i) => i % 2 ? '' : `<path d="M${-470 + i * 104.4}-500h104.4l${(i - 3.5) * 1.7} 74h-111z" fill="#e2224c"/>`).join('')}<rect x="-450" y="-410" width="300" height="330" fill="#fff6d8" stroke="#0d4a37" stroke-width="16"/><rect x="150" y="-410" width="300" height="330" fill="#fff6d8" stroke="#0d4a37" stroke-width="16"/><rect x="-105" y="-410" width="210" height="420" fill="#0d4a37"/><rect x="-78" y="-384" width="156" height="240" fill="#ffeaa6"/><circle cx="70" cy="-120" r="9" fill="#ffc21a"/>${[[-370, 0], [-235, 2], [235, 7], [370, 3]].map(([x, i]) => `<g transform="translate(${x} -88) scale(.62)">${wiadro([roza('#e2224c'), rumianek(), piwonia('#f58aa6'), gerbera('#ff7a2e')][i % 4])}</g>`).join('')}<path d="M-560-80h425V10h-425zM135-80h425V10H135z" fill="#c98c6d"/>`)

const plotno = document.querySelector('[data-alejka]'), ctx = plotno.getContext('2d'), droga = document.querySelector('[data-droga]')
let W, H, F, hor
const miejsce = (x, y, d) => [W / 2 + (x * F) / d, hor - (y * F) / d]
const czworokat = (kolor, ...p) => { ctx.fillStyle = kolor; ctx.beginPath(); p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.fill() }
// Na szerokim ekranie trzeba stanąć dalej od sklepu, żeby zmieścił się szyld
let przedSklepem = 7.4
const stop = (i) => TABLICE[i] - (i === TABLICE.length - 1 ? przedSklepem : ODLEGLOSC)
// Kamera staje przed każdą tablicą, żeby dało się ją przeczytać
const kamera = (p) => { const n = TABLICE.length - 1, s = Math.min(n - 1e-6, Math.max(0, p) * n), i = Math.floor(s), t = Math.min(1, Math.max(0, (s - i - .2) / .62)); return stop(i) + (stop(i + 1) - stop(i)) * t * t * (3 - 2 * t) }

function rysuj() {
  czeka = false
  const r = droga.getBoundingClientRect(), k = kamera(-r.top / (r.height - H))
  const niebo = ctx.createLinearGradient(0, 0, 0, hor); niebo.addColorStop(0, '#ffd873'); niebo.addColorStop(1, '#fff6cf')
  ctx.fillStyle = niebo; ctx.fillRect(0, 0, W, H)
  const daleko = Math.min(DLUGOSC, k + 17)
  czworokat('#f3d6b8', [0, hor], [W, hor], [W, H], [0, H])
  for (let i = Math.floor(daleko / KROK); i >= Math.floor(k / KROK); i--) {
    const z = i * KROK, d0 = Math.max(.32, z - k), d1 = Math.max(.32, z + KROK - k)
    // żywopłot, trawa i płytki
    for (const s of [-1, 1]) {
      czworokat(i % 2 ? '#0d4a37' : '#0f523d', miejsce(s * 4.1, -OCZY, d0), miejsce(s * 4.1, -OCZY, d1), miejsce(s * 4.1, 2.1 + los(i + 1) * .25, d1), miejsce(s * 4.1, 2.1 + los(i) * .25, d0))
      czworokat('#1b6a4a', miejsce(s * 1.2, -OCZY, d0), miejsce(s * 4.1, -OCZY, d0), miejsce(s * 4.1, -OCZY, d1), miejsce(s * 1.2, -OCZY, d1))
    }
    for (let j = 0; j < 4; j++) czworokat((i + j) % 2 ? '#fff3e2' : '#f2b8a4', miejsce(-1.2 + j * .6, -OCZY, d0), miejsce(-.6 + j * .6, -OCZY, d0), miejsce(-.6 + j * .6, -OCZY, d1), miejsce(-1.2 + j * .6, -OCZY, d1))
    ctx.fillStyle = 'rgb(255 244 200 / .05)'; ctx.fillRect(0, 0, W, H)
    if (i === Math.floor(DLUGOSC / KROK)) fronton(DLUGOSC - k)
    const d = z - k
    if (d > .55 && z < DLUGOSC - .5) for (const s of [-1, 1]) for (let j = 2; j >= 0; j--) {
      const [x, y] = miejsce(s * (1.62 + j * .82 + los(i * 3 + j) * .12), -OCZY + j * .34, d), w = (F / d) * .98
      if (x + w / 2 < 0 || x - w / 2 > W) continue
      if (j) { ctx.fillStyle = '#5a3a26'; ctx.fillRect(x - w * .45, y - 2, w * .9, (j * .34 * F) / d + 2) }
      ctx.drawImage(wiadra[(i * 7 + j * 3 + (s > 0 ? 5 : 0) + 700) % 10], x - w / 2, y - w * 1.075, w, w * 1.1)
    }
    TABLICE.slice(1, 4).forEach((t) => { if (Math.floor((t + .3) / KROK) === i) { const q = t + .3 - k; if (q > .5) { const [x, y] = miejsce(0, -OCZY, q), m = F / q / 200; ctx.globalAlpha = Math.min(1, (q - .5) / .9); ctx.drawImage(luk, x - 430 * m * .86, y - 720 * m, 860 * m * .86, 730 * m); ctx.globalAlpha = 1 } } })
  }
  TABLICE.forEach((t, i) => {
    const q = t - k, el = tablice[i], koniec = i === TABLICE.length - 1, s = (koniec ? przedSklepem : ODLEGLOSC) / q
    const o = q < .6 ? 0 : koniec ? Math.min(1, Math.max(0, (przedSklepem + 2.2 - q) / 1.6)) : Math.min(1, Math.max(0, (8.5 - q) / 2.5), Math.max(0, (1.7 - s) / .5))
    el.style.opacity = o; el.style.visibility = o ? 'visible' : 'hidden'
    el.style.transform = `translate(-50%, -50%) translateY(${(koniec ? .3 : -.12) * H * s}px) scale(${s})`
  })
}
function fronton(d) {
  const [x, y] = miejsce(0, -OCZY, d), m = F / d / 200
  ctx.drawImage(sklep, x - 840 * m, y - 1140 * m, 1680 * m, 1155 * m)
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `700 ${105 * m}px Figtree, sans-serif`; ctx.fillText('Kwiatowa Alejka', x, y - 877 * m)
}
let czeka = false
const popros = () => { if (!czeka) { czeka = true; requestAnimationFrame(rysuj) } }
function rozmiar() {
  const g = Math.min(2, devicePixelRatio || 1); W = plotno.clientWidth; H = plotno.clientHeight; F = Math.min(H * .95, W * 1.15); hor = H * .47; przedSklepem = W < 800 ? 5.6 : 7.4
  plotno.width = W * g; plotno.height = H * g; ctx.setTransform(g, 0, 0, g, 0, 0); popros()
}
addEventListener('scroll', popros, { passive: true }); addEventListener('resize', rozmiar)
;[...wiadra, luk, sklep].forEach((i) => i.decode().then(popros, () => {}))
document.fonts.load('700 40px Figtree').then(popros)
rozmiar()
