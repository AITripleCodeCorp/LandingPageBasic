// Kuchnia na wprost w SVG (1600 × 900). Front i blat można podmienić.
const los = (i) => { const x = Math.sin(i * 51.7 + 7) * 43758.5; return x - Math.floor(x) }
export const FRONTY = {
  drewniane: { nazwa: 'Drewniane', opis: 'Naturalne słoje, ciepły kolor.', baza: '#c98d52' },
  foliowane: { nazwa: 'MDF foliowane', opis: 'Miękkie krawędzie, matowa folia.', baza: '#e9e3d6' },
  lakierowane: { nazwa: 'MDF lakierowane', opis: 'Gładki front z połyskiem.', baza: '#b3202c' },
  patynowane: { nazwa: 'MDF patynowane', opis: 'Klasyczny front z przetarciami.', baza: '#dfd3b4' },
  aluminiowe: { nazwa: 'Aluminiowe', opis: 'Rama z aluminium i szkło.', baza: '#a9c9cf' },
  fornirowane: { nazwa: 'Fornirowane', opis: 'Prawdziwe drewno w cienkiej warstwie.', baza: '#6b4028' },
  ramkowe: { nazwa: 'Ramkowe', opis: 'Prosta rama i płaski środek.', baza: '#33566b' },
}
export const BLATY = { granit: ['Granit', '#3a3d42'], corian: ['Corian', '#f4f2ee'], laminat: ['Laminat', '#d9ab72'] }
const przyciemnij = (c, p) => `color-mix(in srgb, ${c}, #000 ${p}%)`, rozjasnij = (c, p) => `color-mix(in srgb, ${c}, #fff ${p}%)`
const sloje = (x, y, w, h, pion, ile, kolor, nr) => Array.from({ length: ile }, (_, i) => { const t = (i + .5 + (los(nr * 9 + i) - .5) * .7) / ile, a = (los(nr + i * 3) - .5) * 14; return pion ? `<path d="M${x + w * t} ${y}q${a} ${h * .5} 0 ${h}"/>` : `<path d="M${x} ${y + h * t}q${w * .5} ${a} ${w} 0"/>` }).join('').replace(/^|$/g, (_, o) => o ? '</g>' : `<g fill="none" stroke="${kolor}" stroke-width="2" opacity=".5">`)

export function front(rodzaj, x, y, w, h, nr = 0, uchwyt = 'dol') {
  const f = FRONTY[rodzaj], c = f.baza, r = (p, a = '') => `<rect x="${x + p}" y="${y + p}" width="${w - 2 * p}" height="${h - 2 * p}" ${a}/>`, id = `f${rodzaj}${nr}`
  const ram = Math.min(26, h * .2), W = { drewniane: () => r(0, `fill="${c}" rx="2"`) + sloje(x, y, w, h, true, 7, przyciemnij(c, 35), nr) + r(ram, `fill="${rozjasnij(c, 10)}" stroke="${przyciemnij(c, 28)}" stroke-width="3"`) + sloje(x + ram, y + ram, w - 2 * ram, h - 2 * ram, true, 5, przyciemnij(c, 30), nr + 40),
    foliowane: () => r(0, `fill="${c}" rx="7"`) + r(ram, `fill="${rozjasnij(c, 25)}" stroke="${przyciemnij(c, 14)}" stroke-width="7" rx="14"`),
    lakierowane: () => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${rozjasnij(c, 30)}"/><stop offset=".3" stop-color="${c}"/><stop offset="1" stop-color="${przyciemnij(c, 18)}"/></linearGradient>` + r(0, `fill="url(#${id})" rx="2"`) + `<path d="M${x + w * .12} ${y}h${w * .26}l${-Math.min(w * .3, h * .5)} ${Math.min(h, w * 1.1)}h${-w * .02}Z" fill="#fff" opacity=".16" clip-path="inset(0)"/>`,
    patynowane: () => r(0, `fill="${c}" rx="2" stroke="#8b6b3e" stroke-width="3"`) + r(ram * .7, `fill="none" stroke="#a5834f" stroke-width="3"`) + r(ram * 1.15, `fill="${rozjasnij(c, 25)}" stroke="#8b6b3e" stroke-width="4"`),
    aluminiowe: () => r(0, 'fill="#c8cdd0" rx="2"') + r(12, `fill="${c}"`) + `<path d="M${x + w * .55} ${y + 14}L${x + 16} ${y + Math.min(h - 14, h * .8)}M${x + w * .8} ${y + 14}L${x + 16} ${y + h - 16}" stroke="#fff" stroke-width="7" opacity=".45"/>`,
    fornirowane: () => r(0, `fill="${c}" rx="1"`) + sloje(x, y, w, h, false, Math.max(4, Math.round(h / 16)), rozjasnij(c, 38), nr),
    ramkowe: () => r(0, `fill="${c}" rx="2"`) + r(ram, `fill="${przyciemnij(c, 14)}"`) + `<path d="M${x + ram} ${y + ram}h${w - 2 * ram}" stroke="${przyciemnij(c, 40)}" stroke-width="4"/>` }[rodzaj]()
  const jasny = ['lakierowane', 'fornirowane', 'ramkowe'].includes(rodzaj) ? '#e7e2d8' : '#2b2d30', p = { dol: [x + w / 2 - 34, y + h - 15], gora: [x + w / 2 - 34, y + 9] }[uchwyt]
  return `<g>${W}<rect x="${p[0]}" y="${p[1]}" width="68" height="6" rx="3" fill="${jasny}"/></g>`
}
export function kuchnia({ rodzaj = 'ramkowe', blat = 'laminat', sciana = '#f3d9b8' } = {}) {
  const b = BLATY[blat][1], F = (...a) => front(rodzaj, ...a), S = 180, X = 330
  const plamki = blat === 'granit' ? Array.from({ length: 170 }, (_, i) => `<circle cx="${X + los(i) * 1080}" cy="${573 + los(i + 200) * 22}" r="${1 + los(i + 400) * 2.2}" fill="${i % 3 ? '#8d939b' : '#d9dde0'}"/>`).join('') : blat === 'laminat' ? sloje(X, 572, 1080, 24, false, 4, '#8f6331', 3) : ''
  const plytki = Array.from({ length: 36 }, (_, i) => `<rect x="${X + 3 + (i % 12) * 90}" y="${386 + Math.floor(i / 12) * 62}" width="84" height="56" fill="#fff" opacity="${.5 + los(i) * .3}"/>`).join('')
  const okno = `<rect x="${X + S * 3 + 14}" y="96" width="332" height="250" fill="#fff"/><rect x="${X + S * 3 + 28}" y="110" width="146" height="222" fill="#b9dff0"/><rect x="${X + S * 3 + 186}" y="110" width="146" height="222" fill="#b9dff0"/><path d="M${X + S * 3 + 28} 332v-70q80-50 146-20v90ZM${X + S * 3 + 186} 332v-96q80-20 146 30v66Z" fill="#6fae6a"/>`
  return `<rect x="-2000" y="-1000" width="5600" height="1900" fill="${sciana}"/><rect x="-2000" y="800" width="5600" height="600" fill="#8a6a4c"/><path d="M-2000 800h5600" stroke="#6d5139" stroke-width="6"/>
  ${plytki}${okno}
  <rect x="${X - 192}" y="86" width="192" height="714" fill="#2b2d30"/>${F(X - 188, 90, 184, 440, 1, 'dol')}${F(X - 188, 536, 184, 236, 2, 'gora')}
  ${[0, 2, 5].map((i) => F(X + i * S + (i === 2 ? 0 : 0) + 2, 90, S - 4, 270, 10 + i, 'dol')).join('')}
  <path d="M${X + S + 40} 90h100v150l36 90v30h-172v-30l36-90Z" fill="#c4c9cc"/><path d="M${X + S + 4} 332h172v28h-172Z" fill="#9aa1a5"/>
  <rect x="${X}" y="596" width="1080" height="204" fill="#2b2d30"/>
  ${[0, 2, 4].map((i) => [600, 660, 716].map((y, k) => F(X + i * S + 2, y, S - 4, 56, 20 + i * 3 + k, 'gora')).join('')).join('')}${[3, 5].map((i) => F(X + i * S + 2, 600, S - 4, 172, 40 + i, 'gora')).join('')}
  <rect x="${X + S + 2}" y="600" width="${S - 4}" height="172" fill="#1b1d20"/><rect x="${X + S + 18}" y="650" width="${S - 36}" height="104" rx="6" fill="#4a3a30"/><rect x="${X + S + 18}" y="632" width="${S - 36}" height="6" rx="3" fill="#c4c9cc"/><g fill="#c4c9cc">${[0, 1, 2, 3].map((i) => `<circle cx="${X + S + 48 + i * 28}" cy="616" r="7"/>`).join('')}</g>
  <rect x="${X - 4}" y="570" width="1088" height="28" rx="3" fill="${b}"/>${plamki}
  <rect x="${X + S + 16}" y="563" width="150" height="8" fill="#1b1d20"/><path d="M${X + S + 40} 563v-46h84v46ZM${X + S + 124} 528h26" fill="#d8572a" stroke="#d8572a" stroke-width="8"/>
  <path d="M${X + S * 3 + 176} 570v-92q0-34 34-34t34 34v14" fill="none" stroke="#8f979c" stroke-width="12"/>
  <path d="M${X + S * 5 + 40} 570l-8-60h76l-8 60Z" fill="#fff"/><g fill="#4f8f55">${[-38, -14, 12, 36].map((k) => `<ellipse cx="0" cy="-44" rx="13" ry="46" transform="translate(${X + S * 5 + 70} 512) rotate(${k})"/>`).join('')}</g>
  <path d="M${X + 40} 570v-50q0-16 16-16h8q16 0 16 16v50ZM${X + 92} 570v-36h30v36Z" fill="#33566b"/>`
}
