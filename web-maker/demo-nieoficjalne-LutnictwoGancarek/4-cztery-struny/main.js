import { wspolne, bezSierot } from '../../src/firma.js'
import { firma, uslugi, pozostale } from '../../src/firmy/gancarek.js'

const $ = (s) => document.querySelector(s)
// Skrzypcowy strój: G, D, A, E. Kolory jak owijki na strunach.
const STRUNY = [['G', 196, 'budowa', '#ffd23f', 7], ['D', 293.66, 'konserwacja', '#4fd08b', 5], ['A', 440, 'brzmienie', '#ff6b4a', 3.4], ['E', 659.25, 'smyczki', '#6db3ff', 2]]
$('[data-struny]').innerHTML = STRUNY.map(([nuta, , id, kolor, gr], i) => `<li style="--k: ${kolor}"><button type="button" aria-expanded="false" aria-controls="o-${id}" data-nr="${i}"><span class="nuta" aria-hidden="true">${nuta}</span><span class="nazwa">${bezSierot(uslugi[id][0])}</span><svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50Q500 50 1000 50" fill="none" stroke="${kolor}" stroke-width="${gr}" vector-effect="non-scaling-stroke"/></svg></button><p id="o-${id}" hidden>${bezSierot(uslugi[id][1])}</p></li>`).join('')
$('[data-pozostale]').innerHTML = pozostale.map(([a, b]) => `<div><dt>${a}</dt><dd>${bezSierot(b)}.</dd></div>`).join('')
wspolne(firma)

// Dźwięk szarpniętej struny (Karplus-Strong): szum krąży w pętli o długości jednego okresu i powoli gaśnie
let audio
const nuty = {}
function graj(hz) {
  audio ??= new AudioContext(); audio.resume()
  if (!nuty[hz]) {
    const sr = audio.sampleRate, okres = Math.round(sr / hz), b = audio.createBuffer(1, sr * 2.4, sr), d = b.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = i < okres ? Math.random() * 2 - 1 : (d[i - okres] + d[i - okres + 1 < i ? i - okres + 1 : i - okres]) * .4985
    nuty[hz] = b
  }
  const z = audio.createBufferSource(), g = audio.createGain(), f = audio.createBiquadFilter()
  z.buffer = nuty[hz]; f.type = 'lowpass'; f.frequency.value = hz * 7; g.gain.setValueAtTime(.32, audio.currentTime); g.gain.linearRampToValueAtTime(0, audio.currentTime + 2.3)
  z.connect(f).connect(g).connect(audio.destination); z.start()
}
const spokoj = matchMedia('(prefers-reduced-motion: reduce)')
const drgania = new Map()
function drgaj(b, sila) {
  if (spokoj.matches) return
  const p = b.querySelector('path'), t0 = performance.now(), hz = 9 + b.dataset.nr * 3; drgania.set(b, t0)
  const klatka = (t) => {
    if (drgania.get(b) !== t0) return
    const s = (t - t0) / 1000, a = sila * Math.exp(-s * 2.2)
    p.setAttribute('d', `M0 50Q500 ${a > .4 ? 50 + a * Math.cos(s * hz * 6.283) : 50} 1000 50`)
    if (a > .4) requestAnimationFrame(klatka)
  }
  requestAnimationFrame(klatka)
}
const guziki = [...document.querySelectorAll('[data-nr]')]
guziki.forEach((b) => {
  b.addEventListener('pointerenter', () => drgaj(b, 16))
  b.addEventListener('click', () => {
    const otworz = b.getAttribute('aria-expanded') !== 'true'
    guziki.forEach((x) => { const tak = x === b && otworz; x.setAttribute('aria-expanded', tak); document.getElementById(x.getAttribute('aria-controls')).hidden = !tak })
    drgaj(b, 74); graj(STRUNY[b.dataset.nr][1])
  })
})
