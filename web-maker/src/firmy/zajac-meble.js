// Rysunki mebli i drewna. Słoje liczą się ze stałego ziarna, więc za każdym razem wyglądają tak samo.
const los = (i) => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x) }
const n = (x) => x.toFixed(1)

/** Proste słoje wzdłuż deski */
export const sloje = (x, y, w, h, ile, ziarno = 1) => Array.from({ length: ile }, (_, i) => {
  const yy = y + ((i + .5 + (los(i + ziarno) - .5) * .7) / ile) * h, a = (los(i * 3 + ziarno) - .5) * h * .16
  return `<path d="M${x} ${n(yy)}c${n(w * .3)} ${n(a)} ${n(w * .6)} ${n(-a)} ${w} ${n(a * .4)}" stroke-width="${n(.8 + los(i * 7 + ziarno) * 2.4)}"/>`
}).join('')

/** Piramida: fornir składany z dwóch lustrzanych liści */
export const piramida = (cx, dol, w, h, ile, ziarno = 1) => Array.from({ length: ile }, (_, i) => {
  const t = (i + 1) / ile, ww = w * .5 * (.12 + t * .95), hh = h * (.1 + t * 1.05), d = (los(i + ziarno) - .5) * h * .05
  return `<path d="M${n(cx - ww)} ${n(dol)}C${n(cx - ww * .82)} ${n(dol - hh * .5 + d)} ${n(cx - ww * .22)} ${n(dol - hh * .62 - d)} ${n(cx)} ${n(dol - hh)}C${n(cx + ww * .22)} ${n(dol - hh * .62 - d)} ${n(cx + ww * .82)} ${n(dol - hh * .5 + d)} ${n(cx + ww)} ${n(dol)}" stroke-width="${n(1 + los(i * 5 + ziarno) * 3)}"/>`
}).join('')

/** Rzeźbiona rozeta */
export const rozeta = (cx, cy, r) => `<g transform="translate(${cx} ${cy})">${Array.from({ length: 10 }, (_, i) => `<path transform="rotate(${i * 36})" d="M0 0C${n(-r * .34)} ${n(-r * .4)} ${n(-r * .3)} ${n(-r * .92)} 0 ${-r}C${n(r * .3)} ${n(-r * .92)} ${n(r * .34)} ${n(-r * .4)} 0 0z"/>`).join('')}<circle r="${n(r * .27)}" class="jasne"/></g>`

const uchwyt = (x, y, k = '') => `<g class="uchwyt ${k}" transform="translate(${x} ${y})"><path d="M-24-4q24 34 48 0" fill="none" stroke="#d9a441" stroke-width="7" stroke-linecap="round"/><circle cx="-24" cy="-5" r="8" fill="#d9a441"/><circle cx="24" cy="-5" r="8" fill="#d9a441"/></g>`
const noga = (x, s, k = '') => `<g class="noga ${k}" transform="translate(${x} 470) scale(${s} 1)"><path d="M0 0h92v14c-30 2-40 14-42 30-2 18-10 30-28 34H4c4-12 4-22 2-36C4 28 0 18 0 0z" class="ciemne"/><path d="M14 14c14 2 24 10 26 22M12 30c8 2 13 8 14 16" fill="none" class="kreska" stroke-width="4" stroke-linecap="round"/></g>`

/** Komoda. Klasy na elemencie nad rysunkiem (np. .po-fornir) decydują, co jest już naprawione. */
export const komoda = () => {
  const szuflady = [118, 236, 354].map((y, i) => `
    <g class="szuflada"><rect x="112" y="${y}" width="496" height="104" class="fornir"/>
      <svg x="112" y="${y}" width="496" height="104" viewBox="0 0 496 104"><g class="rysunek-sloi" fill="none">${piramida(124, 104, 300, 96, 13, i + 2)}${piramida(372, 104, 300, 96, 13, i + 2)}</g></svg>
      ${i === 1 ? '<path class="brak-forniru" d="M352 340v-62l30-12 22 14 34-24 20-20h132l18 0v64l-34 10-26-8-30 22-40-6-36 22z"/><g class="brak-forniru-sloje" fill="none">' + sloje(400, 262, 190, 50, 6, 9) + '</g>' : ''}
      <rect x="112" y="${y}" width="496" height="104" fill="none" class="ramka" stroke-width="5"/>
      ${uchwyt(214, y + 48)}${uchwyt(506, y + 48, i === 2 ? 'nowe' : '')}
      <path d="M352 ${y + 44}a8 8 0 1 1 16 0l-3 20h-10z" fill="#2a1408"/></g>`).join('')
  return `
    ${noga(92, 1)}${noga(628, -1, 'nowe')}<g class="podporka"><rect x="560" y="528" width="76" height="20" rx="3" fill="#b9432f"/><rect x="566" y="508" width="66" height="20" rx="3" fill="#e8dcc0"/><rect x="556" y="488" width="80" height="20" rx="3" fill="#2f5d73"/></g>
    <rect x="80" y="86" width="560" height="386" class="korpus"/><g class="rysunek-sloi" fill="none"><g transform="translate(108 88) rotate(90)">${sloje(0, 0, 382, 26, 5, 4)}</g><g transform="translate(638 88) rotate(90)">${sloje(0, 0, 382, 26, 5, 7)}</g></g>
    ${szuflady}
    <path d="M52 86V70q0-10 10-10h596q10 0 10 10v16z" class="korpus"/><rect x="66" y="86" width="588" height="12" class="ciemne"/><rect x="66" y="462" width="588" height="16" class="ciemne"/><g class="rysunek-sloi" fill="none">${sloje(56, 62, 608, 22, 4, 12)}</g>
    <g class="ubytek"><path d="M668 60h-74l10 10 14-3 12 13 18-2 8 9h12z" class="sciana"/><path d="M604 70l14-3 12 13 18-2 8 9" fill="none" stroke="#d9ae78" stroke-width="6" stroke-linejoin="round"/><path d="M94 176l10 22-9 20 12 26-8 24" fill="none" stroke="#2a1408" stroke-width="5" stroke-linejoin="round"/></g>
    <g class="ozdoba nowe jasna-rzezba">${rozeta(360, 40, 34)}<path d="M320 60c-30 0-44-22-78-18-20 2-22 18-8 18zM400 60c30 0 44-22 78-18 20 2 22 18 8 18z"/></g>
    <g class="owady" fill="#1d0d05">${Array.from({ length: 26 }, (_, i) => `<circle cx="${n(130 + los(i * 2 + 5) * 150)}" cy="${n(370 + los(i * 3 + 8) * 80)}" r="${n(2.6 + los(i) * 2.4)}"/>`).join('')}<g transform="translate(250 436) rotate(28)"><ellipse rx="15" ry="9" fill="#3a2114"/><circle cx="16" r="6" fill="#1d0d05"/><path d="M-6-8l-5-9M3-9l3-9M-6 8l-5 9M3 9l3 9M20-3l8-6M20 3l8 6" stroke="#1d0d05" stroke-width="2.6" stroke-linecap="round"/></g></g>
    <g class="matowe"><path d="M52 86V70q0-10 10-10h596q10 0 10 10v16h-28v386H80V86z" fill="#cbb9a4" opacity=".36"/></g>
    <g class="polysk" fill="#fff"><path d="M150 98h70L92 470H80V300z" opacity=".17"/><path d="M430 98h110L410 470H300z" opacity=".15"/><path d="M566 98h22L458 470h-22z" opacity=".15"/><path d="M76 64h360l-10 5H76z" opacity=".5"/></g>`
}

/** Małe meble na zamówienie */
export const male = {
  rama: `<path fill-rule="evenodd" class="korpus" d="M100 12c50 0 78 40 78 98s-28 98-78 98-78-40-78-98 28-98 78-98zm0 28c-34 0-52 30-52 70s18 70 52 70 52-30 52-70-18-70-52-70z"/><ellipse cx="100" cy="110" rx="52" ry="70" fill="#cfe3e6"/><path d="M66 128l44-70h18l-54 86zM88 160l46-74 6 12-40 66z" fill="#fff" opacity=".6"/><g class="ciemne">${rozeta(100, 22, 20)}</g>`,
  szafka: `<path d="M34 196l-6 16h14l8-16zM166 196l6 16h-14l-8-16z" class="ciemne"/><rect x="28" y="22" width="144" height="176" class="korpus"/><rect x="18" y="12" width="164" height="14" rx="3" class="ciemne"/><rect x="42" y="40" width="116" height="30" class="fornir"/><rect x="42" y="82" width="116" height="102" class="fornir"/><svg x="42" y="82" width="116" height="102" viewBox="0 0 116 102"><g class="rysunek-sloi" fill="none">${piramida(58, 102, 130, 96, 11, 3)}</g></svg><circle cx="100" cy="55" r="5" fill="#d9a441"/><circle cx="148" cy="132" r="5" fill="#d9a441"/>`,
  szkatulka: `<path d="M22 108h156v78q0 8-8 8H30q-8 0-8-8z" class="korpus"/><g class="rysunek-sloi" fill="none">${sloje(24, 112, 152, 78, 7, 5)}</g><path d="M22 108L40 44q2-8 10-8h100q8 0 10 8l18 64z" class="fornir"/><path d="M40 100l14-52h92l14 52z" fill="none" class="kreska" stroke-width="3"/><g class="ciemne" transform="translate(0 4)">${rozeta(100, 72, 24)}</g><rect x="14" y="102" width="172" height="12" rx="3" class="ciemne"/><path d="M86 108h28v28q-14 12-28 0z" fill="#d9a441"/><path d="M96 120a4 4 0 1 1 8 0l-2 12h-4z" fill="#2a1408"/>`,
}
/** Kolory drewna wspólne dla rysunków */
export const DREWNO = '.korpus{fill:#8a4a23}.ozdoba{fill:#6d3818}.fornir{fill:#a35a2a}.ciemne{fill:#5a2b12}.jasne{fill:#c98a4b}.kreska,.ramka{stroke:#4a210c}.rysunek-sloi{stroke:#6b3213;opacity:.62}'
