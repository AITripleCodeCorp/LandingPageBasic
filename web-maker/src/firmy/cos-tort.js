// Tort rysowany piętro po piętrze. Każde piętro to walec: bok, zaokrąglony spód i jaśniejszy wierzch.
const n = (x) => x.toFixed(1)
const los = (i) => { const x = Math.sin(i * 78.3) * 43758.5; return x - Math.floor(x) }

export const roza = (x, y, r, [a, b, c] = ['#f0452e', '#d42f22', '#8e1414']) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(los(x + y) * 72)})">${[0, 1, 2, 3, 4].map((i) => `<circle cx="${n(Math.cos(i * 1.257) * r * .5)}" cy="${n(Math.sin(i * 1.257) * r * .5)}" r="${n(r * .6)}" fill="${i % 2 ? b : a}"/>`).join('')}<circle r="${n(r * .56)}" fill="${a}"/><path d="M${n(r * .3)} 0a${n(r * .3)} ${n(r * .3)} 0 1 1-${n(r * .3)}-${n(r * .3)}a${n(r * .2)} ${n(r * .2)} 0 0 1 ${n(r * .1)} ${n(r * .36)}" fill="none" stroke="${c}" stroke-width="${n(r * .13)}" stroke-linecap="round"/></g>`
export const lisc = (x, y, r, kat, kolor = '#3f7d4e') => `<path transform="translate(${n(x)} ${n(y)}) rotate(${n(kat)})" d="M0 0q${n(r * .5)} ${n(-r * .5)} ${n(r * 1.3)} 0q${n(-r * .8)} ${n(r * .5)} ${n(-r * 1.3)} 0z" fill="${kolor}"/>`
const jagoda = (x, y, r, i) => i % 3 === 1 ? `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#d7263d"/><circle cx="${n(x - r * .3)}" cy="${n(y - r * .3)}" r="${n(r * .26)}" fill="#ff9aa5"/>` : `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * .86)}" fill="${i % 3 ? '#4b2b7f' : '#31376f'}"/><circle cx="${n(x)}" cy="${n(y - r * .3)}" r="${n(r * .3)}" fill="#8f94d6"/>`

/** kolory: od dołu do góry; ozdoba: brak | kwiaty | owoce | polewa | falbany; roze: kolory kwiatów */
export function tort({ kolory, ozdoba = 'brak', roze, polewa = '#5a2a1c', cx = 300, dol = 600, w0 = 400, h0 = 124, patera = '#fff' }) {
  let y = dol, nad = ''
  const ile = kolory.length, krok = Math.min(80, (w0 - 110) / Math.max(ile - 1, 1))
  const pietra = kolory.map((kolor, i) => {
    const w = w0 - krok * i, h = h0 - i * 5, a = w / 2, b = w * .07, g = y - h, na = (t) => [cx - Math.cos(t) * a, Math.sin(t) * b]
    const bok = `M${n(cx - a)} ${n(g)}V${n(y)}A${n(a)} ${n(b)} 0 0 0 ${n(cx + a)} ${n(y)}V${n(g)}A${n(a)} ${n(b)} 0 0 1 ${n(cx - a)} ${n(g)}z`
    let s = `<path d="${bok}" fill="${kolor}"/>`
    if (ozdoba === 'falbany') s += [0, 1, 2, 3].map((r) => { const ilef = Math.round(w / 21); return Array.from({ length: ilef }, (_, k) => { const t = ((k + .5) / ilef) * Math.PI, [x, d] = na(t); return `<ellipse cx="${n(x)}" cy="${n(g + 20 + r * (h / 4) + d)}" rx="${n(3 + 12 * Math.sin(t))}" ry="15" fill="${kolor}" stroke="#000" stroke-opacity=".17" stroke-width="2.5"/>` }).join('') }).reverse().join('')
    s += `<path d="${bok}" fill="url(#cien)"/><ellipse cx="${cx}" cy="${n(g)}" rx="${n(a)}" ry="${n(b)}" fill="${kolor}"/><ellipse cx="${cx}" cy="${n(g)}" rx="${n(a)}" ry="${n(b)}" fill="#fff" opacity=".38"/>`
    if (ozdoba === 'polewa') s += `<ellipse cx="${cx}" cy="${n(g)}" rx="${n(a)}" ry="${n(b)}" fill="${polewa}"/><g stroke="${polewa}" stroke-width="17" stroke-linecap="round">${Array.from({ length: Math.round(w / 23) }, (_, k, ) => { const t = ((k + .5) / Math.round(w / 23)) * Math.PI, [x, d] = na(t); return `<path d="M${n(x)} ${n(g + d - 2)}v${n(12 + los(k + i * 9) * h * .5)}" stroke-width="${n(8 + 11 * Math.sin(t))}"/>` }).join('')}</g><ellipse cx="${n(cx - a * .3)}" cy="${n(g - b * .2)}" rx="${n(a * .4)}" ry="${n(b * .3)}" fill="#fff" opacity=".16"/>`
    if (ozdoba === 'owoce') { const r = 13, ilo = Math.round(w / 24); nad += Array.from({ length: ilo }, (_, k) => { const t = ((k + .5) / ilo) * Math.PI, [x, d] = na(t); return (k % 4 === 2 ? lisc(x, g + d * .72 - 8, 15, -50 + los(k) * 60) : '') + jagoda(cx + (x - cx) * .93, g + d * .72 - 6, r, k + i) }).join('') + (i === ile - 1 ? [[-34, -20], [0, -26], [34, -20], [-17, -42], [17, -42], [0, -60]].map(([x, d], k) => jagoda(cx + x, g + d + 6, 17, k + 1)).join('') : '') }
    if (ozdoba === 'kwiaty') {
      const strona = i % 2 ? 1 : -1, x = cx + strona * a * .52, yy = g + b * .7
      nad += lisc(x - 40, yy + 4, 34, 160) + lisc(x + 38, yy + 6, 34, 20) + lisc(x + 6, yy + 24, 30, 84) + roza(x - 26, yy, 27, roze) + roza(x + 25, yy - 3, 31, roze) + roza(x + 2, yy + 26, 21, roze)
      if (i === ile - 1) nad += lisc(cx - 34, g - 12, 34, 200) + lisc(cx + 34, g - 12, 34, -20) + roza(cx - 24, g - 14, 28, roze) + roza(cx + 26, g - 16, 30, roze) + roza(cx, g - 42, 31, roze)
    }
    y = g
    return `<g data-pietro="${i}">${s}</g>`
  }).join('')
  return `<defs><linearGradient id="cien"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a0a20" stop-opacity=".24"/></linearGradient></defs>
    <path d="M${cx - 46} ${dol + 24}h92l26 74q-72 22-144 0z" fill="${patera}"/><path d="M${cx + 10} ${dol + 24}h36l26 74q-30 9-60 11z" fill="#2a0a20" opacity=".1"/><ellipse cx="${cx}" cy="${dol + 16}" rx="${w0 * .6}" ry="${w0 * .062}" fill="#2a0a20" opacity=".18"/><ellipse cx="${cx}" cy="${dol + 8}" rx="${w0 * .6}" ry="${w0 * .062}" fill="${patera}"/>
    ${pietra}<g data-ozdoby>${nad}</g>`
}
