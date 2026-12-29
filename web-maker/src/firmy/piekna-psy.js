// Pies z prostych kształtów, bokiem. Łapy stoją na y = 0, wymiary w tych samych jednostkach dla każdej rasy.
// d: długość tułowia, l: łapy, g: grubość, h: promień głowy, p: pysk, ucho: stoi | wisi | puch, ogon: kita | luk | prosty
export function pies({ d, l, g, h, p, ucho, ogon, futro = 0 }) {
  const gora = -(l + g), gx = d + g * 0.12, gy = gora - h * 0.55, n = (x) => x.toFixed(1)
  const lapa = (x, klasa) => `<path class="${klasa}" d="M${n(x)} ${n(-l - g * 0.3)}V${n(-g * 0.13)}h${n(g * 0.1)}" fill="none" stroke-width="${n(g * 0.27)}"/>`
  const loki = futro ? Array.from({ length: Math.round(d / futro) + 1 }, (_, i) => `<circle cx="${n(i * futro)}" cy="${n(-l - futro * 0.2)}" r="${n(futro * 0.62)}"/>`).join('') : ''
  const uszy = {
    stoi: `<path d="M${n(gx - h * 0.85)} ${n(gy - h * 0.4)}L${n(gx - h * 0.5)} ${n(gy - h * 1.75)}L${n(gx + h * 0.15)} ${n(gy - h * 0.8)}Z"/>`,
    wisi: `<ellipse class="cien" cx="${n(gx - h * 0.55)}" cy="${n(gy + h * 0.35)}" rx="${n(h * 0.42)}" ry="${n(h * 0.95)}" transform="rotate(12 ${n(gx - h * 0.55)} ${n(gy)})"/>`,
    puch: `<circle class="cien" cx="${n(gx - h * 0.7)}" cy="${n(gy + h * 0.1)}" r="${n(h * 0.62)}"/><circle cx="${n(gx)}" cy="${n(gy - h * 0.85)}" r="${n(h * 0.55)}"/>`,
  }[ucho]
  const ogony = {
    kita: `<path d="M${n(g * 0.3)} ${n(gora + g * 0.3)}q${n(-g * 0.9)} ${n(-g * 0.2)} ${n(-g * 0.75)} ${n(-g * 1.05)}" fill="none" stroke-width="${n(g * 0.42)}"/>`,
    luk: `<path d="M${n(g * 0.3)} ${n(gora + g * 0.25)}q${n(-g * 0.7)} ${n(-g * 0.9)} ${n(g * 0.15)} ${n(-g * 0.95)}" fill="none" stroke-width="${n(g * 0.34)}"/>`,
    prosty: `<path d="M${n(g * 0.3)} ${n(gora + g * 0.3)}l${n(-g * 0.95)} ${n(-g * 0.55)}" fill="none" stroke-width="${n(g * 0.2)}"/>`,
  }[ogon]
  return `<g class="pies" fill="currentColor" stroke="currentColor" stroke-width="0" stroke-linecap="round" stroke-linejoin="round">
    ${lapa(d * 0.24, 'cien')}${lapa(d * 0.8, 'cien')}<g class="ogon">${ogony}</g>
    <rect x="0" y="${n(gora)}" width="${n(d)}" height="${n(g)}" rx="${n(g * 0.46)}"/>${loki}${lapa(d * 0.12, '')}${lapa(d * 0.92, '')}
    <path d="M${n(d - g * 0.35)} ${n(gora + g * 0.45)}L${n(gx)} ${n(gy)}" fill="none" stroke-width="${n(Math.min(g * 0.7, h * 1.5))}"/>
    <circle cx="${n(gx)}" cy="${n(gy)}" r="${n(h)}"/><rect x="${n(gx)}" y="${n(gy - h * 0.1)}" width="${n(h * 0.6 + p)}" height="${n(h * 0.95)}" rx="${n(h * 0.42)}"/>${uszy}
    <circle class="oko" cx="${n(gx + h * 0.35)}" cy="${n(gy - h * 0.25)}" r="${n(Math.max(2.2, h * 0.13))}"/><circle class="nos" cx="${n(gx + h * 0.6 + p - h * 0.12)}" cy="${n(gy + h * 0.08)}" r="${n(Math.max(2.6, h * 0.22))}"/></g>`
}
export const psy = {
  mini: { d: 62, l: 24, g: 34, h: 23, p: 7, ucho: 'puch', ogon: 'luk', futro: 13 },
  maly: { d: 112, l: 24, g: 42, h: 25, p: 24, ucho: 'wisi', ogon: 'prosty' },
  sredni: { d: 124, l: 62, g: 56, h: 32, p: 22, ucho: 'wisi', ogon: 'kita' },
  duzy: { d: 158, l: 86, g: 76, h: 40, p: 32, ucho: 'stoi', ogon: 'kita' },
  olbrzym: { d: 206, l: 92, g: 112, h: 58, p: 26, ucho: 'wisi', ogon: 'kita', futro: 34 },
}
export const szczenie = { d: 58, l: 26, g: 42, h: 34, p: 7, ucho: 'wisi', ogon: 'luk' }
/** Wszystkie psy w rzędzie na jednej linii */
export const rzad = (odstep = 46) => {
  let x = 40
  return Object.entries(psy).map(([id, k]) => { const s = `<g data-pies="${id}" transform="translate(${x} 0)">${pies(k)}</g>`; x += k.d + k.g * 0.12 + k.h + k.p + odstep + k.g * 0.4; return s }).join('')
}
