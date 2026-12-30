import { $, $$, img, src, suwak, ileZdjec, bezRuchu } from '../../src/gardens/wspolne.js'
import { ALBUMY } from '../../src/gardens/albumy.js'
import { OFERTA, PIELEGNACJA } from '../../src/gardens/dane.js'

$('#glowny').innerHTML = suwak('front', 'dom z czerwonym dachem', 1280, 980)
$('.por-s').innerHTML = [['taras', 'taras z kostki i trawnik', 1280, 1065, 'Taras, alejka i trawnik'], ['dom', 'dom z cegły i duży trawnik', 1280, 865, 'Trawnik i rabata pod oknami'], ['dabrowa', 'dom w Dąbrowie Tarnowskiej', 1280, 905, 'Dąbrowa Tarnowska: miesiąc między zdjęciami']].map(([n, o, w, h, t]) => `<figure>${suwak(n, o, w, h)}<figcaption>${t}</figcaption></figure>`).join('')

// Na starcie suwak raz pokazuje, że da się go przesunąć
const s = $('#glowny .suwak')
if (!bezRuchu) {
  let t0
  const ruch = (t) => {
    t0 ??= t; const p = Math.min((t - t0) / 2600, 1)
    if (s.dataset.ruszony) return
    const x = 88 - 38 * (1 - (1 - p) ** 3); s.style.setProperty('--x', x + '%'); $('input', s).value = x
    if (p < 1) requestAnimationFrame(ruch)
  }
  s.style.setProperty('--x', '88%'); setTimeout(() => requestAnimationFrame(ruch), 500)
}

// Kadry z jednej kamery: numer zdjęcia, etap, opis. Równanie terenu to 17.04.2025, gotowy trawnik 5.06.2025, stąd siedem tygodni w tekście.
const KADRY = [[1, 'Pusta łąka', 'Tak wyglądała działka przy nowym domu.'], [2, 'Podbudowa tarasu', 'Ciężki sprzęt i płyta, na której stanie taras.'], [4, 'Gotowy taras', 'Taras i ścieżka z płyt są już na miejscu.'], [3, 'Równanie ziemi', 'Przygotowujemy teren pod trawnik.'], [5, 'Trawnik pod osłoną', 'Trawa rośnie pod okryciem.'], [6, 'Zielony trawnik', 'Okrycie zdjęte, można wyjść na trawę.']]
$('.kam-f').innerHTML = KADRY.map(([n, d, t]) => `<img src="${src('kamera-' + n)}" alt="${d}: ${t}" width="1500" height="714">`).join('')
$('.kam-s ol').innerHTML = KADRY.map(([, d], i) => `<li><button data-k="${i}" aria-label="${d}"><span>${d}</span></button></li>`).join('')
let k = 0, zegar
const kadr = (i) => {
  k = i
  $$('.kam-f img').forEach((e, j) => e.classList.toggle('on', j <= i))
  $$('.kam-s ol button').forEach((e, j) => { e.classList.toggle('byl', j <= i); e.toggleAttribute('aria-current', j === i) })
  $('.kam-d b').textContent = KADRY[i][1]; $('.kam-d span').textContent = KADRY[i][2]
}
const stop = () => { clearInterval(zegar); zegar = 0; $('.kam-g').textContent = 'Odtwórz' }
$('.kam-s ol').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { stop(); kadr(+b.dataset.k) } })
$('.kam-g').addEventListener('click', () => {
  if (zegar) return stop()
  kadr(k === 5 ? 0 : k + 1); $('.kam-g').textContent = 'Zatrzymaj'
  zegar = setInterval(() => (k === 5 ? stop() : kadr(k + 1)), 1700)
})
kadr(0)
if (!bezRuchu) new IntersectionObserver((w, o) => { if (w[0].isIntersecting) { o.disconnect(); if (!zegar && !k) $('.kam-g').click() } }, { threshold: .6 }).observe($('.kam-f'))

$('.skarpa ol').innerHTML = [[3, 'Skarpa przed pracą'], [4, 'Zdejmujemy darń i wyrównujemy'], [5, 'Rozkładamy geokratę'], [1, 'Kruszywo, rośliny i nowe schody']].map(([n, t]) => `<li><button data-album="skarpa" data-nr="${n - 1}">${img('skarpa-' + n, t)}<span>${t}</span></button></li>`).join('')

const lista = ALBUMY.filter((a) => !['projekty', 'izolacja', 'skarpa', 'maszyny'].includes(a.id))
const rysuj = (n) => { $('.albumy').innerHTML = lista.slice(0, n).map((a) => `<li><button data-album="${a.id}">${img(a.id + '-1')}<span><b>${a.nazwa}</b>${ileZdjec(a.wym.length)}</span></button></li>`).join('') }
rysuj(10)
$('.wiecej').addEventListener('click', (e) => { rysuj(99); e.target.remove() })
$('.of-kol').innerHTML = OFERTA.map(([t, l]) => `<div><h3>${t}</h3><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')
$('.piel-s ul').innerHTML = PIELEGNACJA.map((x) => `<li>${x}</li>`).join('')
