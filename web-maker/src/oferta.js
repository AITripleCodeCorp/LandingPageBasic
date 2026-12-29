// Wspólne dane i logika terminów dla wersji 1, 3 i 4.
export const zabiegi = [
  { id: 'rozmaryn', nazwa: 'Oczyszczanie z rozmarynem', opis: 'Para, peeling i olejek rozmarynowy dla skóry, która szybko się przetłuszcza', czas: 60, cena: 220, grupa: 'oczyszczanie', img: 'rozmaryn', alt: 'Buteleczka olejku i gałązki rozmarynu' },
  { id: 'olej', nazwa: 'Masaż twarzy olejem', opis: 'Powolny masaż twarzy, szyi i karku na ciepłym oleju', czas: 50, cena: 190, grupa: 'relaks', img: 'pipeta', alt: 'Olejek nabierany pipetą z buteleczki' },
  { id: 'miod', nazwa: 'Maska miodowa', opis: 'Gęsta maska z miodem dla skóry suchej po zimie', czas: 45, cena: 160, grupa: 'nawilzanie', img: 'miod', alt: 'Miód w ceramicznej miseczce' },
  { id: 'nawilzanie', nazwa: 'Głębokie nawilżanie', opis: 'Trzy warstwy: tonik, serum i krem, każda wmasowana osobno', czas: 60, cena: 240, grupa: 'nawilzanie', img: 'lisc', alt: 'Krople wody na zielonym liściu' },
  { id: 'krem', nazwa: 'Krem mieszany na miejscu', opis: 'Dobieramy bazę i oleje, a słoiczek zabierasz do domu', czas: 30, cena: 140, grupa: 'nawilzanie', img: 'sloiczek', alt: 'Otwarty słoiczek kremu w dłoniach' },
  { id: 'brwi', nazwa: 'Regulacja i henna brwi', opis: 'Kształt dobrany do twarzy, kolor do włosów', czas: 40, cena: 110, grupa: 'brwi', img: 'portret', alt: 'Twarz kobiety z podkreślonymi brwiami' },
]

export const dodajDni = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
export const klucz = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

function wielkanoc(r) {
  const a = r % 19, b = Math.floor(r / 100), c = r % 100
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const s = h + l - 7 * m + 114
  return new Date(r, Math.floor(s / 31) - 1, (s % 31) + 1)
}

export function swieto(d) {
  const md = `${d.getMonth() + 1}-${d.getDate()}`
  if (['1-1', '1-6', '5-1', '5-3', '8-15', '11-1', '11-11', '12-24', '12-25', '12-26'].includes(md)) return true
  const w = wielkanoc(d.getFullYear())
  return [0, 1, 49, 60].some((n) => klucz(dodajDni(w, n)) === klucz(d))
}

// Godziny otwarcia w minutach od północy albo null, gdy zamknięte.
export function godziny(d) {
  if (d.getDay() === 0 || swieto(d)) return null
  return d.getDay() === 6 ? [540, 840] : [540, 1140]
}

export const hhmm = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`

// Terminy demonstracyjne: stałe dla danego dnia, bez serwera.
export function terminy(d, czas, teraz = new Date()) {
  const g = godziny(d)
  if (!g) return []
  const dzis = klucz(d) === klucz(teraz)
  const min = dzis ? teraz.getHours() * 60 + teraz.getMinutes() + 60 : 0
  const wynik = []
  for (let t = g[0]; t + czas <= g[1]; t += 60) {
    const los = Math.abs(Math.sin(d.getDate() * 12.9 + d.getMonth() * 78.2 + t * 0.37) * 43758.5) % 1
    if (los > 0.45 && t >= min) wynik.push(t)
  }
  return wynik
}

export function najblizszy(czas = 60, teraz = new Date()) {
  for (let i = 0; i < 30; i++) {
    const d = dodajDni(teraz, i)
    const t = terminy(d, czas, teraz)
    if (t.length) return { d, t: t[0] }
  }
  return null
}

export function kiedy(d, teraz = new Date()) {
  if (klucz(d) === klucz(teraz)) return 'dziś'
  if (klucz(d) === klucz(dodajDni(teraz, 1))) return 'jutro'
  return new Intl.DateTimeFormat('pl', { weekday: 'long', day: 'numeric', month: 'long' }).format(d)
}

export function status(teraz = new Date()) {
  const m = teraz.getHours() * 60 + teraz.getMinutes()
  const g = godziny(teraz)
  if (g && m >= g[0] && m < g[1]) return { otwarte: true, tekst: `Otwarte dziś do ${hhmm(g[1])}` }
  for (let i = g && m < g[0] ? 0 : 1; i < 14; i++) {
    const d = dodajDni(teraz, i)
    const x = godziny(d)
    if (x) return { otwarte: false, tekst: `Zamknięte, otwieramy ${kiedy(d, teraz)} o ${hhmm(x[0])}` }
  }
}

export const telefonOk = (v) => /^(\+?48)?\d{9}$/.test(v.replace(/[\s()-]/g, ''))

export function plikIcs(z, d, t) {
  const f = (m) => `${klucz(d).replaceAll('-', '')}T${String(Math.floor(m / 60)).padStart(2, '0')}${String(m % 60).padStart(2, '0')}00`
  const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Listowie//Demo//PL', 'BEGIN:VEVENT', `UID:${stamp}@listowie.example`, `DTSTAMP:${stamp}`, `DTSTART:${f(t)}`, `DTEND:${f(t + z.czas)}`, `SUMMARY:Listowie: ${z.nazwa}`, 'LOCATION:ul. Przykładowa 12\\, Kraków', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
  return URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
}
