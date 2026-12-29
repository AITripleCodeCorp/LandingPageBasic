// Rysunki dla Thai Organic: lotos, kamienie, liście i twarz do kobido. Własne SVG.
const PLATEK = 'M0 0C-40-38-36-112 0-152 36-112 40-38 0 0Z'
/** Kwiat lotosu, środek na dole w punkcie x, y */
export const lotos = (x, y, s = 1, [a, b, c] = ['#e8638f', '#f491ae', '#fcc6d2']) => {
  const rzad = (katy, skala, kolor) => katy.map((k) => `<path d="${PLATEK}" fill="${kolor}" transform="rotate(${k}) scale(${skala})"/>`).join('')
  return `<g transform="translate(${x} ${y}) scale(${s})">${rzad([-84, 84, -58, 58, -30, 30, 0], 1, a)}${rzad([-70, 70, -44, 44, -15, 15], .88, b)}${rzad([-54, 54, -27, 27, 0], .68, c)}<path d="M-120 2q120 26 240 0-40 34-120 34T-120 2Z" fill="${a}"/></g>`
}
const lisc = (x, y, s, k, kolor) => `<g transform="translate(${x} ${y}) rotate(${k}) scale(${s})"><path d="M0 0C-60-60-58-190 0-270 58-190 60-60 0 0Z" fill="${kolor}"/><path d="M0 0V-240M0-60l-34-34M0-60l34-34M0-110l-38-38M0-110l38-38M0-160l-28-28M0-160l28-28" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3"/></g>`
const swieca = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="0" rx="44" ry="12" fill="#c9772f"/><path d="M-44 0v-62h88V0q-44 24-88 0Z" fill="#f3a953"/><ellipse cy="-62" rx="44" ry="12" fill="#ffd9a0"/><path d="M0-66C-14-82-10-98 0-116c10 18 14 34 0 50Z" fill="#fff3c9"/><circle cy="-88" r="70" fill="#ffe9ad" opacity=".22"/></g>`
export const kamienie = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="150" ry="46" fill="#2f3440"/><ellipse cx="-20" cy="-12" rx="104" ry="20" fill="#4b5262"/><ellipse cx="8" cy="-72" rx="112" ry="38" fill="#3e4454"/><ellipse cx="-8" cy="-84" rx="72" ry="14" fill="#5d6579"/><ellipse cx="-6" cy="-130" rx="74" ry="28" fill="#50576a"/><ellipse cx="-16" cy="-138" rx="42" ry="9" fill="#717a90"/></g>`
export const scena = () => `<rect width="1000" height="1000" fill="#f7cdb4"/><circle cx="690" cy="330" r="190" fill="#fbe3c8"/>
  ${lisc(130, 660, 2.1, -18, '#2f7a63')}${lisc(250, 700, 1.7, 14, '#24604f')}${lisc(900, 660, 1.9, 22, '#2f7a63')}${lisc(820, 700, 1.4, -12, '#3f9478')}
  <path d="M0 640h1000v360H0Z" fill="#7a3f5d"/><path d="M0 640h1000v26H0Z" fill="#93506f"/>
  ${kamienie(250, 800, 1.25)}${lotos(590, 800, 1.7)}${swieca(880, 830, 1.25)}`
export const kadrDlonie = () => `<rect width="640" height="512" fill="#cfe5da"/>${lisc(90, 520, 1.5, -24, '#2f7a63')}${lisc(560, 530, 1.6, 20, '#2f7a63')}${kamienie(320, 410, 1.35)}`
export const kadrKobido = () => `<rect width="640" height="512" fill="#fbd3d9"/><g transform="translate(320 262) scale(.94)" fill="none" stroke="#7c2142" stroke-width="7" stroke-linecap="round">${twarz()}</g>`
export const kadrKapiel = () => `<rect width="640" height="512" fill="#f6dcae"/><path d="M70 270h500l-46 190q-204 50-408 0Z" fill="#a65f2b"/><path d="M160 278l22 196M320 280v212M480 278l-22 196" stroke="#7d431a" stroke-width="6"/><path d="M84 338h472" stroke="#5f3111" stroke-width="16"/><ellipse cx="320" cy="270" rx="250" ry="52" fill="#fdf4e4"/>${lotos(250, 280, .52)}${lotos(410, 290, .4)}`
/** Twarz z zamkniętymi oczami, środek w 0,0, wysokość około 460 */
export const twarz = () => `<path d="M-132-70C-138 60-92 196 0 214 92 196 138 60 132-70"/><path d="M-132-70C-128-176-70-226 0-226S128-176 132-70"/>
  <path d="M-132-84C-70-104-22-150-4-200 30-146 84-104 132-84"/><path d="M-60-222C-40-290 40-290 60-222"/>
  <path d="M-94-26q30-22 62-4M94-26q-30-22-62-4"/><path d="M-90 18q28 22 58 0M90 18q-28 22-58 0"/><path d="M-82 28l-8 10M-62 33l-3 12M-42 28l6 10M82 28l8 10M62 33l3 12M42 28l-6 10"/>
  <path d="M-10 0q-4 50-18 76 10 16 28 12 18 4 28-12"/><path d="M-42 134q22-18 42-6 20-12 42 6-20 28-42 28t-42-28ZM-42 134q42 10 84 0"/>`
