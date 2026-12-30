// Twarz do kobido: rysunek i ruchy dłoni. Środek w 0,0. Prawa strona ruchów jest narysowana, lewa to odbicie.
const kwiat = (x, y, s) => `<g class="t-kwiat" transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map((k) => `<path d="M0 0C-24-14-26-46-4-58 20-50 22-18 0 0Z" transform="rotate(${k})"/>`).join('')}<circle r="9"/></g>`
export const twarz = () => `
<g class="t-tyl"><path d="M-78-196C-96-300 96-300 78-196Z"/><path d="M-138-40C-166-190-84-238 0-238S166-190 138-40C142 20 128 70 108 96H-108C-128 70-142 20-138-40Z"/></g>
<g class="t-skora"><path d="M-54 150V236C-60 274-190 268-212 344V410H212V344C190 268 60 274 54 236V150Z"/><path d="M-130-28c-26-8-30 26-20 52 6 16 16 24 28 20ZM130-28c26-8 30 26 20 52-6 16-16 24-28 20Z"/><path d="M-132-70C-138 60-92 196 0 214 92 196 138 60 132-70 124-150 70-196 0-196S-124-150-132-70Z"/></g>
<path class="t-cien" d="M-54 196Q0 236 54 196V222Q0 262-54 222Z"/>
<g class="t-recznik"><path d="M-213 362Q0 306 213 362V410H-213Z"/></g>
<g class="t-tyl"><path d="M-133-34C-128-60-126-66-118-72-68-100-24-140-4-198-70-206-146-160-133-34ZM133-34C128-60 126-66 118-72 78-98 26-136-4-198 70-206 146-160 133-34Z"/></g>
<g class="t-linie"><path d="M-94-26q30-22 62-4M94-26q-30-22-62-4"/><path d="M-90 18q28 22 58 0M90 18q-28 22-58 0"/><path d="M-82 28l-8 10M-62 33l-3 12M-42 28l6 10M82 28l8 10M62 33l3 12M42 28l-6 10"/><path d="M-10 0q-4 50-18 76 10 16 28 12 18 4 28-12"/><path d="M-26 262q14 16 20 34M26 262q-14 16-20 34"/></g>
<path class="t-usta" d="M-42 134q22-18 42-6 20-12 42 6-20 28-42 28t-42-28Z"/><path class="t-linie" d="M-42 134q42 10 84 0"/>
${kwiat(-112, -128, .72)}`

/** Ruchy czterech masaży, te same kierunki co w pierwszej wersji */
export const RUCHY = {
  ikigai: ['M14-60C40-78 78-78 112-62', 'M34 62C62 70 92 58 112 34', 'M20 186C62 172 92 138 110 96', 'M14-120C44-128 78-122 102-104'],
  sakura: ['M50 160C78 128 96 88 106 44', 'M34 104C60 84 82 50 98 8', 'M34-46C50-74 66-98 78-122', 'M8 194C52 186 86 150 108 104'],
  kaizen: ['M62 92a20 20 0 1 0 20-30 22 22 0 0 0-26 24', 'M44-92a18 18 0 1 0 20-24 20 20 0 0 0-24 20', 'M58 158a15 15 0 1 0 16-22 17 17 0 0 0-20 18'],
  geisha: ['M22-58C36-92 48-118 58-146', 'M54-50C74-74 90-90 104-106', 'M38 76C64 66 90 42 110 10', 'M74 122C92 98 104 76 114 48', 'M8-64C10-104 12-130 12-168'],
}
/** Sześć etapów według opisu „Kobido + peeling twarzy” na Booksy */
export const ETAPY = [
  { nazwa: 'Oczyszczenie', opis: 'Mleczko i ciepła woda zmywają twarz przed masażem.', ruchy: ['M12-150C70-150 112-110 112-60', 'M30 60C60 30 110 40 110 80 106 120 60 130 40 100', 'M10 196C60 190 96 150 112 100'] },
  { nazwa: 'Rozciąganie na sucho', opis: 'Terapeutka rozciąga mięśnie twarzy, jeszcze bez kosmetyku.', ruchy: ['M16-90H112', 'M40 62L116 34', 'M34 176L108 104'] },
  { nazwa: 'Ugniatanie i głaskanie', opis: 'Właściwy masaż z olejkiem. Różne techniki puszczają napięcie z mięśni.', ruchy: ['M34 78q16-26 30 0t28-4 20-18', 'M20-100q18-22 32 0t30 0 22 6', 'M24 176q20 4 28-18t26-18 18-30'] },
  { nazwa: 'Masaż limfatyczny', opis: 'Lekkie ruchy od środka twarzy na boki i w dół szyi.', ruchy: ['M16-96C64-104 116-76 126-20', 'M34 66C70 74 108 56 126 30', 'M128 40C116 110 78 160 46 206V286'] },
  { nazwa: 'Masaż liftingujący', opis: 'Ruchy w górę, wzdłuż owalu, policzków i czoła.', ruchy: ['M8 198C56 190 92 150 112 96', 'M46 150C76 120 98 84 108 40', 'M36 98C62 78 84 46 100 4', 'M34-46C48-80 58-110 64-142'] },
  { nazwa: 'Peeling z owsem', opis: 'Na koniec bardzo delikatny peeling, który pasuje do każdego rodzaju skóry.', ruchy: ['M70 84a16 16 0 1 0 1 0', 'M62-98a16 16 0 1 0 1 0', 'M46 158a13 13 0 1 0 1 0', 'M96 26a12 12 0 1 0 1 0', 'M4-128a14 14 0 1 0 1 0'] },
]

/**
 * Rysuje twarz w podanym svg i prowadzi po niej dłonie: dwa palce jadą przodem, za nimi zostaje ślad.
 * ustaw(ruchy) zmienia układ, klatka(czas) przesuwa animację, calosc() pokazuje wszystkie ślady bez ruchu.
 */
export function dlonie(svg) {
  svg.innerHTML = `${twarz()}<g class="t-ruchy"></g>`
  const g = svg.querySelector('.t-ruchy')
  let slady = []
  const pol = (d) => `<path d="${d}"/><circle r="10"/><circle r="10"/>`
  const ustaw = (ruchy) => {
    g.innerHTML = `<g>${ruchy.map(pol).join('')}</g><g transform="scale(-1 1)">${ruchy.map(pol).join('')}</g>`
    slady = [...g.querySelectorAll('path')].map((p, i) => ({ p, dl: p.getTotalLength(), palce: [p.nextElementSibling, p.nextElementSibling.nextElementSibling], o: (i % ruchy.length) * .32 }))
    calosc()
  }
  const rysuj = (s, k, widac) => {
    s.p.style.strokeDasharray = `${s.dl * k} ${s.dl + 1}`; s.p.style.opacity = widac * .75
    const a = s.p.getPointAtLength(s.dl * k), b = s.p.getPointAtLength(Math.max(0, s.dl * k - 3)), c = s.p.getPointAtLength(3), z = s.p.getPointAtLength(0)
    const [dx, dy] = k * s.dl > 3 ? [a.x - b.x, a.y - b.y] : [c.x - z.x, c.y - z.y], n = Math.hypot(dx, dy) || 1
    s.palce.forEach((e, i) => { const w = i ? -11 : 11; e.setAttribute('cx', a.x - dy / n * w); e.setAttribute('cy', a.y + dx / n * w); e.style.opacity = widac })
  }
  const calosc = () => slady.forEach((s) => rysuj(s, 1, 1))
  const klatka = (czas) => slady.forEach((s) => {
    const f = Math.max(0, czas - s.o) % 3.4 / 3.4, x = Math.min(1, f / .55), k = x * x * (3 - 2 * x)
    rysuj(s, k, czas < s.o ? 0 : f < .06 ? f / .06 : f > .8 ? Math.max(0, 1 - (f - .8) / .16) : 1)
  })
  return { ustaw, klatka, calosc }
}
