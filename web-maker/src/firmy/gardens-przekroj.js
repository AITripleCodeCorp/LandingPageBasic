// Przekrój przez ogród w SVG (1600 × 1000). Miejsca przycisków są w PUNKTY.
const los = (i) => { const x = Math.sin(i * 63.3 + 8) * 43758.5; return x - Math.floor(x) }
const TRAWNIK = 430
export const PUNKTY = {
  fundamenty: { x: 236, y: 640, nazwa: 'Izolacja fundamentów', opis: 'Ocieplamy ściany pod ziemią i od razu układamy przy nich odwodnienie.' },
  taras: { x: 455, y: 510, nazwa: 'Podbudowa tarasu', opis: 'Pod kostką, kamieniem albo drewnem musi być utwardzony grunt. Inaczej taras się zapadnie.' },
  nawadnianie: { x: 730, y: 520, nazwa: 'Nawadnianie', opis: 'Rury chowamy pod trawą. Zraszacze wysuwają się same, gdy system podlewa.' },
  krety: { x: 905, y: 590, nazwa: 'Siatka przeciw kretom', opis: 'Kładziemy ją pod trawnikiem. Kret zostaje na dole, a trawa jest równa.' },
  odwodnienie: { x: 1075, y: 765, nazwa: 'Odwodnienie', opis: 'Rura w żwirze zbiera nadmiar wody i odprowadza ją z ogrodu.' },
  skarpa: { x: 1322, y: 372, nazwa: 'Geokrata na skarpie', opis: 'Plastikowa kratka trzyma ziemię na pochyłym terenie. Rośliny szybko ją zakrywają.' },
}
const trawa = (x0, x1, f, nr) => Array.from({ length: Math.round((x1 - x0) / 7) }, (_, i) => { const x = x0 + i * 7 + los(i + nr) * 5, h = 16 + los(i * 3 + nr) * 17, y = f(x); return `<path d="M${x.toFixed(1)} ${y + 3}l${((los(i * 7 + nr) - .5) * 13).toFixed(1)} ${-h.toFixed(1)} 5 ${h.toFixed(1)}Z"/>` }).join('')
const krzak = (x, y, r, a, b) => `<g transform="translate(${x} ${y})"><path d="M${-r} 0a${r * .6} ${r * .6} 0 0 1 ${r * .3} ${-r * .9} ${r * .75} ${r * .75} 0 0 1 ${r * 1.35} ${-r * .05} ${r * .6} ${r * .6} 0 0 1 ${r * .35} ${r * .95}Z" fill="${a}"/>${Array.from({ length: 11 }, (_, i) => `<circle cx="${(los(i + x) - .5) * r * 1.5}" cy="${-r * .2 - los(i * 5 + x) * r * .95}" r="${r * .11}" fill="${b}"/>`).join('')}</g>`
export const skarpa = (x) => TRAWNIK - Math.max(0, Math.min(1, (x - 1190) / 300)) ** 1 * 190
export function przekroj() {
  const kam = (x, y, w, h, n, kolory, r0, nr) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x + los(i + nr) * w}" cy="${y + los(i * 3 + nr) * h}" rx="${r0 * (.6 + los(i * 5 + nr) * .7)}" ry="${r0 * (.45 + los(i * 7 + nr) * .5)}" fill="${kolory[i % kolory.length]}"/>`).join('')
  const kratka = Array.from({ length: 12 }, (_, i) => { const x = 1196 + i * 25, y = skarpa(x); return `<path d="M${x} ${y + 4}v34M${x} ${y + 21}l25 ${-190 / 12}"/>` }).join('')
  return `<rect x="-1200" y="-800" width="4000" height="1400" fill="#bfe4f2"/>
  <path d="M-1200 ${TRAWNIK}H1190L1490 240H2800V1000H-1200Z" fill="#6b4327"/><path d="M-1200 640Q400 600 800 650T2800 600V1900H-1200Z" fill="#8f5e36"/><path d="M-1200 860Q300 820 900 880T2800 830V1900H-1200Z" fill="#b98550"/>
  ${kam(260, 660, 1340, 190, 34, ['#a9774a', '#7a4d2c', '#c79a68'], 15, 3)}${kam(0, 890, 1600, 110, 26, ['#a06f3f', '#d3a873'], 18, 70)}
  <rect x="-1200" y="-800" width="1370" height="1650" fill="#f6efe2"/><rect x="-1200" y="${TRAWNIK - 40}" width="1370" height="460" fill="#a9adb0"/><rect x="-1200" y="850" width="1440" height="56" fill="#8b9094"/><rect x="24" y="110" width="104" height="250" fill="#3c4a55"/><rect x="34" y="120" width="84" height="230" fill="#9ed0e6"/>
  <rect x="170" y="${TRAWNIK - 10}" width="34" height="420" fill="#ffd34d"/><path d="M171 ${TRAWNIK + 10}l32 24M171 ${TRAWNIK + 50}l32 24M171 ${TRAWNIK + 90}l32 24M171 ${TRAWNIK + 130}l32 24M171 ${TRAWNIK + 170}l32 24M171 ${TRAWNIK + 210}l32 24M171 ${TRAWNIK + 250}l32 24M171 ${TRAWNIK + 290}l32 24M171 ${TRAWNIK + 330}l32 24M171 ${TRAWNIK + 370}l32 24" stroke="#d99f14" stroke-width="4"/><rect x="204" y="${TRAWNIK}" width="8" height="410" fill="#24282b"/>
  <circle cx="246" cy="812" r="24" fill="#e8602c"/><circle cx="246" cy="812" r="14" fill="#7fc4e0"/>
  <path d="M212 ${TRAWNIK + 22}H640V${TRAWNIK + 130}H212Z" fill="#8d8a84"/>${kam(222, TRAWNIK + 60, 410, 62, 90, ['#b9b6af', '#6f6c67', '#d1cec7'], 11, 200)}<rect x="212" y="${TRAWNIK + 22}" width="428" height="24" fill="#e6cf9b"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${213 + i * 61}" y="${TRAWNIK - 8}" width="58" height="30" rx="3" fill="${i % 2 ? '#c9c5bc' : '#dad6cd'}"/>`).join('')}
  <path d="M300 422V330h150v92M288 330h174" stroke="#7a4d2c" stroke-width="12" fill="none"/><path d="M375 422V236" stroke="#5b4636" stroke-width="8"/><path d="M262 300Q375 188 488 300Z" fill="#e8602c"/><path d="M337 300Q350 240 375 236 400 240 413 300Z" fill="#fff"/>
  <path d="M652 ${TRAWNIK + 92}H1190" stroke="#1c2a30" stroke-width="15"/>${[780, 1010].map((x) => `<path d="M${x} ${TRAWNIK + 92}V${TRAWNIK - 24}" stroke="#1c2a30" stroke-width="17"/><rect x="${x - 13}" y="${TRAWNIK - 38}" width="26" height="16" rx="4" fill="#e8602c"/><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 15" class="woda"><path d="M${x} ${TRAWNIK - 42}q-60-110-125 34"/><path d="M${x} ${TRAWNIK - 42}q-34-130-74 24"/><path d="M${x} ${TRAWNIK - 42}q60-110 125 34"/><path d="M${x} ${TRAWNIK - 42}q34-130 74 24"/></g>`).join('')}
  <path d="M646 ${TRAWNIK + 160}H1186" stroke="#fff" stroke-width="4"/><path d="M646 ${TRAWNIK + 160}H1186" stroke="#fff" stroke-width="16" stroke-dasharray="4 14"/>
  <path d="M640 742Q720 690 800 700 880 690 930 664 980 690 966 736 900 790 780 780 690 800 640 742Z" fill="#3a2415"/><g transform="translate(872 734)"><ellipse rx="62" ry="38" fill="#2a2a31"/><path d="M44-24q38 8 48 24-12 20-48 20Z" fill="#2a2a31"/><circle cx="92" r="9" fill="#f29cab"/><circle cx="60" cy="-12" r="4" fill="#fff"/><path d="M28 28l22 20M36 24l24 12M-28 32l-8 18" stroke="#f29cab" stroke-width="9" stroke-linecap="round"/></g>
  <path d="M1015 900V700h120v200Z" fill="#9b978f"/>${kam(1024, 712, 102, 180, 60, ['#c4c0b7', '#7b7771', '#dcd8cf'], 12, 400)}<circle cx="1075" cy="848" r="34" fill="#e8b42c"/><circle cx="1075" cy="848" r="23" fill="#4aa3cc"/>
  <g stroke="#17201c" stroke-width="7" fill="none">${kratka}</g>
  <g fill="#3e8f3f">${trawa(642, 1192, () => TRAWNIK, 1)}${trawa(1192, 1495, skarpa, 90)}${trawa(1490, 2800, () => 240, 200)}</g><path d="M640 ${TRAWNIK}H1190L1490 240H2800" stroke="#2f7433" stroke-width="13" fill="none" stroke-linejoin="round"/>
  ${krzak(1270, skarpa(1270) + 10, 46, '#4f8f45', '#f7d14a')}${krzak(1352, skarpa(1352) + 10, 40, '#3b7a3c', '#e06a8c')}${krzak(1552, 240, 66, '#4f8f45', '#fff')}`
}
