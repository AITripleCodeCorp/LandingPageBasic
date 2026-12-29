// Firma ogrodnicza M.K Ogrody, Tarnów. Dane z Map Google, stan na 29.12.2026.
// Zakres prac pochodzi z opinii klientów, więc przed wdrożeniem trzeba go potwierdzić z właścicielem.
export const firma = {
  strona: '/demo-nieoficjalne-MKOgrody',
  nazwa: 'M.K Ogrody',
  telefon: '535 051 119',
  adres: ['Chłopska 26', '33-100 Tarnów'],
  mapa: 'https://www.google.com/maps/search/?api=1&query=Firma+ogrodnicza+M.K+ogrody+Tarn%C3%B3w',
  godziny: [['Poniedziałek', '6:30–19:00'], ['Wtorek', '6:30–21:30'], ['Środa do soboty', '6:30–21:00'], ['Niedziela', '10:30–16:30']],
  cta: { tekst: 'Zadzwoń do nas', krotko: '535 051 119', href: 'tel:+48535051119' },
  profile: [['Opinie w Google', 'https://www.google.com/maps/search/?api=1&query=Firma+ogrodnicza+M.K+ogrody+Tarn%C3%B3w']],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy M.K Ogrody. Dane z Map Google, stan na 29.12.2026. Ogrody na stronie są narysowane, to nie są realizacje firmy.',
}
/** Godziny otwarcia od niedzieli (0) do soboty (6), w minutach od północy */
export const OTWARTE = [[630, 990], [390, 1140], [390, 1290], [390, 1260], [390, 1260], [390, 1260], [390, 1260]]
export const uslugi = {
  zakladanie: ['Zakładanie ogrodów', 'Od przygotowania terenu po gotowy ogród.'],
  koszenie: ['Koszenie', 'Raz albo regularnie przez cały sezon.'],
  drzewa: ['Przycinanie drzew', 'Także krzewów w ogrodzie.'],
  sadzenie: ['Sadzenie', 'Pomagamy dobrać rośliny do miejsca.'],
  porzadek: ['Porządek po pracy', 'Zostawiamy uprzątnięty teren.'],
}
