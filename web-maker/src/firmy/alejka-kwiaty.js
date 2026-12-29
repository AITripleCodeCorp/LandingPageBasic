// Kwiaty Kwiatowej Alejki rysowane w SVG. Każdy kwiat ma środek w (0, 0) i promień ok. 50.
const n = (x) => +x.toFixed(1)
const los = (i) => { const x = Math.sin(i * 78.23 + 4) * 43758.5; return x - Math.floor(x) }
const hex = (h) => { const p = h.length === 4 ? h.replace(/[^#]/g, '$&$&') : h; return [1, 3, 5].map((i) => parseInt(p.slice(i, i + 2), 16)) }
export const mieszaj = (a, b, t) => { const [x, y] = [hex(a), hex(b)]; return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('') }
const kolo = (ile, f, obrot = 0) => Array.from({ length: ile }, (_, i) => f((i / ile) * 360 + obrot, i)).join('')
const jasniej = (k, t) => mieszaj(k, '#ffffff', t), ciemniej = (k, t) => mieszaj(k, '#3a0a1e', t)

export const roza = (k) => kolo(5, (a, i) => `<g transform="rotate(${n(a)})"><path d="M-30-14C-36-44-16-54 0-52C16-54 36-44 30-14 18 6-18 6-30-14z" fill="${i % 2 ? jasniej(k, .16) : jasniej(k, .06)}" stroke="${ciemniej(k, .16)}" stroke-width="1.2"/></g>`)
  + kolo(4, (a, i) => `<g transform="rotate(${n(a)})"><path d="M-23-8C-27-32-12-38 0-36 12-38 27-32 23-8 12 6-12 6-23-8z" fill="${ciemniej(k, i % 2 ? .06 : .13)}" stroke="${ciemniej(k, .28)}" stroke-width="1.1"/></g>`, 38)
  + `<circle r="19" fill="${ciemniej(k, .2)}"/><path d="M-13 5C-17-9-3-17 8-11 17-5 14 9 4 11-6 13-10 4-6-2-2-7 7-6 7 1" fill="none" stroke="${jasniej(k, .22)}" stroke-width="4" stroke-linecap="round"/>`
export const piwonia = (k) => [[11, 40, 17, .3], [10, 29, 16, .14], [8, 18, 13, 0]].map(([ile, d, r, t], j) => `<circle r="${d + 2}" fill="${jasniej(k, t)}"/>` + kolo(ile, (a, i) => `<circle cx="${n(d * Math.cos(a / 57.3))}" cy="${n(d * Math.sin(a / 57.3))}" r="${n(r - los(i + j) * 3)}" fill="${jasniej(k, Math.max(0, t - (i % 2) * .08))}" stroke="${ciemniej(k, .12)}" stroke-width="1"/>`, j * 17)).join('') + `<circle r="13" fill="${ciemniej(k, .14)}"/>` + kolo(7, (a) => `<circle cx="${n(7 * Math.cos(a / 57.3))}" cy="${n(7 * Math.sin(a / 57.3))}" r="2.6" fill="#ffd75e"/>`)
export const gerbera = (k) => kolo(17, (a) => `<ellipse cy="-31" rx="7.6" ry="21" transform="rotate(${n(a)})" fill="${k}" stroke="${ciemniej(k, .2)}" stroke-width=".9"/>`) + kolo(13, (a) => `<ellipse cy="-20" rx="5.4" ry="14" transform="rotate(${n(a)})" fill="${jasniej(k, .28)}"/>`, 9) + `<circle r="12" fill="#4a2413"/><circle r="6" fill="#8a5a1f"/>`
export const rumianek = () => kolo(12, (a) => `<ellipse cy="-31" rx="9" ry="20" transform="rotate(${n(a)})" fill="#fff" stroke="#cfd6cf" stroke-width="1"/>`) + '<circle r="15" fill="#f7bf24"/><circle cx="-3" cy="-3" r="8" fill="#ffd75e"/>'
export const tulipan = (k) => `<path d="M-30-6C-34-34-24-46-20-52-12-44-6-40 0-54 6-40 12-44 20-52 24-46 34-34 30-6 26 24 12 34 0 34-12 34-26 24-30-6z" fill="${ciemniej(k, .12)}"/><path d="M0-54C16-34 20 6 0 34-20 6-16-34 0-54z" fill="${jasniej(k, .14)}"/><path d="M-20-52C-34-20-28 20 0 34-14 10-16-20-20-52z" fill="${k}"/>`
export const lisc = (dl = 70, k = '#2f7a4d') => `<path d="M0 0C${n(-dl * .3)} ${n(-dl * .35)} ${n(-dl * .2)} ${n(-dl * .8)} 0 ${-dl} ${n(dl * .2)} ${n(-dl * .8)} ${n(dl * .3)} ${n(-dl * .35)} 0 0z" fill="${k}"/><path d="M0-4V${n(-dl * .86)}" stroke="${jasniej(k, .3)}" stroke-width="1.6"/>`
export const eukaliptus = (dl = 110, k = '#7fae9a') => `<path d="M0 0q8 ${-dl / 2} 0 ${-dl}" fill="none" stroke="${ciemniej(k, .3)}" stroke-width="2.4"/>` + Array.from({ length: 5 }, (_, i) => { const y = -dl * (.22 + i * .18), r = 15 - i * 1.7; return `<ellipse cx="${-r * .9}" cy="${n(y)}" rx="${r}" ry="${n(r * .78)}" fill="${k}" transform="rotate(24 0 ${n(y)})"/><ellipse cx="${r * 1.1}" cy="${n(y - 6)}" rx="${r}" ry="${n(r * .78)}" fill="${jasniej(k, .16)}" transform="rotate(-24 0 ${n(y)})"/>` }).join('') + `<ellipse cy="${-dl - 4}" rx="7" ry="10" fill="${jasniej(k, .16)}"/>`
const drobne = (k = '#fff') => Array.from({ length: 9 }, (_, i) => { const x = (los(i) - .5) * 62, y = -50 - los(i + 20) * 50; return `<path d="M0 0Q${n(x / 3)} ${n(y / 2)} ${n(x)} ${n(y)}" fill="none" stroke="#6c9a72" stroke-width="1.3"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(5 + los(i + 7) * 3)}" fill="${k}"/>` }).join('')
const g = (x, y, s, r, t) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(s * 100) / 100})">${t}</g>`
const wach = (ile, od, do_, r, f) => Array.from({ length: ile }, (_, i) => { const a = od + ((do_ - od) * i) / (ile - 1); return g(Math.sin(a / 57.3) * r, -Math.cos(a / 57.3) * r, 1, a, f(i)) }).join('')

/** Bukiet: kwiaty to lista narysowanych kwiatów, papier i wstazka to kolory. Mieści się w -220..220 na -240..330. */
export function bukiet({ kwiaty, papier, wstazka, zielen = '#2f7a4d', dodatek = eukaliptus() }) {
  const k = (i) => kwiaty[i % kwiaty.length]
  return Array.from({ length: 7 }, (_, i) => `<path d="M${-36 + i * 12} 120L${-46 + i * 15} ${n(312 + los(i) * 16)}" stroke="${i % 2 ? zielen : ciemniej(zielen, .3)}" stroke-width="7" stroke-linecap="round"/>`).join('')
    + wach(9, -112, 112, 118, (i) => (i % 2 ? dodatek : lisc(96, i % 4 ? zielen : ciemniej(zielen, .25)))) + wach(5, -70, 70, 108, () => drobne())
    + `<path d="M-168 4Q0 96 168 4L44 232H-44z" fill="${papier}"/><path d="M-168 4Q-70 66 6 62L-14 232h-30z" fill="${jasniej(papier, .3)}"/><path d="M168 4L44 232H10Q60 120 168 4z" fill="${ciemniej(papier, .1)}"/>`
    + wach(7, -96, 96, 124, (i) => g(0, 0, .9, i * 40, k(i))) + wach(4, -52, 52, 66, (i) => g(0, 0, 1.04, i * 63, k(i + 2))) + g(-46, 26, .96, 20, k(1)) + g(50, 24, .96, 70, k(3)) + g(2, 8, 1.14, 0, k(0))
    + `<path d="M-46 206h92v26h-92z" fill="${wstazka}"/><path d="M-4 220C-50 178-78 202-66 222-58 240-28 236-4 220zM4 220C50 178 78 202 66 222 58 240 28 236 4 220z" fill="${wstazka}" stroke="${ciemniej(wstazka, .25)}" stroke-width="2"/><path d="M-8 224l-30 86 20-6 10 14 12-92zM8 224l34 78-20-2-8 16-14-90z" fill="${ciemniej(wstazka, .1)}"/><rect x="-10" y="208" width="20" height="24" rx="6" fill="${ciemniej(wstazka, .2)}"/>`
}
/** Wieniec o promieniu ok. 230 */
export function wieniec({ kwiaty, zielen = '#2c5a41', wstazka = '#efe9da' }) {
  const po = (ile, r, f, o = 0) => kolo(ile, (a, i) => g(Math.cos(a / 57.3) * r, Math.sin(a / 57.3) * r, 1, a + 90, f(i)), o)
  return `<circle r="150" fill="none" stroke="${ciemniej(zielen, .35)}" stroke-width="66"/>` + po(30, 158, (i) => g(0, 0, 1, 62 + los(i) * 20, lisc(88, i % 2 ? zielen : ciemniej(zielen, .3)))) + po(30, 138, (i) => g(0, 0, 1, 118 + los(i) * 24, lisc(70, jasniej(zielen, .12))), 6) + po(12, 158, (i) => g(0, 0, .7, 60, eukaliptus(90, '#8fb3a0')), 9)
    + po(14, 152, (i) => g((los(i) - .5) * 10, (los(i + 3) - .5) * 34, i % 2 ? .82 : .98, i * 50, kwiaty[i % kwiaty.length]))
    + `<path d="M-22 178L-92 316l34-6 16 26L6 190zM22 178l74 136-36-4-14 26L-6 190z" fill="${wstazka}"/><path d="M0 182C-52 138-96 160-82 188-70 212-30 204 0 186 30 204 70 212 82 188 96 160 52 138 0 182z" fill="${wstazka}" stroke="${ciemniej(wstazka, .18)}" stroke-width="2"/><rect x="-13" y="168" width="26" height="30" rx="7" fill="${ciemniej(wstazka, .12)}"/>`
}
/** Kosz z kwiatami w -210..210 na -250..250 */
export function kosz({ kwiaty, wiklina = '#b9783a', wstazka = '#fff' }) {
  const k = (i) => kwiaty[i % kwiaty.length]
  return `<path d="M-128 70C-150-300 150-300 128 70" fill="none" stroke="${ciemniej(wiklina, .2)}" stroke-width="15"/><path d="M-128 70C-150-300 150-300 128 70" fill="none" stroke="${jasniej(wiklina, .2)}" stroke-width="5" stroke-dasharray="14 10"/>`
    + g(0, 60, 1, 0, wach(9, -96, 96, 96, (i) => (i % 2 ? eukaliptus(96) : lisc(92))) + wach(6, -88, 88, 116, (i) => g(0, 0, .9, i * 44, k(i))) + wach(4, -50, 50, 58, (i) => g(0, 0, 1.02, i * 70, k(i + 1))) + g(-104, 14, .84, 0, k(2)) + g(104, 14, .84, 30, k(3)) + g(-36, 16, .92, 0, k(1)) + g(38, 16, .92, 30, k(0)))
    + `<path d="M-160 92H160L124 246H-124z" fill="${wiklina}"/>` + Array.from({ length: 5 }, (_, r) => Array.from({ length: 11 }, (_, i) => { const w = 150 - r * 7.4, x = -w + (i * 2 * w) / 11; return (i + r) % 2 ? `<rect x="${n(x)}" y="${108 + r * 28}" width="${n((2 * w) / 11)}" height="22" rx="7" fill="${jasniej(wiklina, .22)}"/>` : '' }).join('')).join('')
    + `<rect x="-170" y="80" width="340" height="24" rx="12" fill="${ciemniej(wiklina, .15)}"/>` + g(112, 92, .62, 0, `<path d="M0 0C-50-42-78-18-66 2-58 20-28 16 0 0 50-42 78-18 66 2 58 20 28 16 0 0zM-8 4l-26 84 20-8 14 12 8-88zM8 4l32 80-20-4-12 14z" fill="${wstazka}"/>`)
}
/** Wiadro z ciętymi kwiatami jednego gatunku, stoi na y = 0, wysokość ok. 400 */
export function wiadro(kwiat, metal = '#b8c4c6', ziarno = 0) {
  const p = [[-88, -268], [84, -276], [-46, -318], [44, -326], [0, -352], [-104, -214], [102, -220], [-54, -240], [54, -246], [0, -278], [-18, -204], [34, -196]]
  return p.map(([x, y], i) => `<path d="M${n(x * .3)}-120Q${n(x * .5)} ${n(y * .6)} ${x} ${y}" fill="none" stroke="${i % 2 ? '#3f8a50' : '#2b6b40'}" stroke-width="6"/>`).join('') + wach(7, -72, 72, 34, (i) => lisc(92, i % 2 ? '#2f7a4d' : '#3f8a50')).replace(/^/, '<g transform="translate(0 -138)">') + '</g>'
    + p.map(([x, y], i) => g(x + (los(i + ziarno) - .5) * 14, y, .84 + los(i + ziarno + 5) * .16, los(i + ziarno) * 50 - 25, kwiat)).join('')
    + `<path d="M-84-150H84L64 0H-64z" fill="${metal}"/><path d="M-84-150h46L-34 0h-30z" fill="${jasniej(metal, .4)}"/><path d="M84-150H52L42 0h22z" fill="${ciemniej(metal, .2)}"/><path d="M-79-112H79M-68-32H68" stroke="${ciemniej(metal, .22)}" stroke-width="4"/><rect x="-90" y="-158" width="180" height="14" rx="7" fill="${ciemniej(metal, .1)}"/>`
}
