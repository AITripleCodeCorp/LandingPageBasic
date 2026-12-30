import { firma } from '../../src/firmy/zajac.js'
import { ogolna } from '../../src/ogolna.js'

ogolna({
  salon: firma.strona,
  nazwa: firma.nazwa,
  tytul: 'Renowacja mebli zabytkowych w Tarnowie',
  opis: 'Pracuję we własnej pracowni, głównie tradycyjnymi technikami stolarskimi. Dzięki nim mebel zachowuje oryginalny charakter.',
  cta: firma.cta,
  zdjecie: { img: 'zajac/warsztat-kwadrat.webp', alt: 'Szafka nocna z lat 50. na stole w mojej pracowni' },
  fakty: [['Telefon', firma.telefon], ['E-mail', firma.profile[0][0]], ['Pracownia', 'Tarnów'], ['Wykształcenie', 'Studium Renowacji Mebli Zabytkowych']],
  karty: [
    { grupa: 'naprawa', img: 'zajac/rzezba-dlonie.webp', alt: 'Dłonie dopasowują kawałek rzeźbionego drewna, zdjęcie poglądowe', opis: 'Uzupełniam ubytki, kładę fornir i dorabiam to, czego brakuje.' },
    { grupa: 'wykonczenie', img: 'zajac/blat-polysk.webp', alt: 'Błyszczący blat stolika po renowacji', opis: 'Wykańczam meble politurą albo woskiem.' },
    { grupa: 'male', img: 'zajac/szafka-prawa.webp', alt: 'Szafka nocna po renowacji', opis: 'Szkatułki, szafki i ramy luster w historycznych stylach.' },
  ],
  cennikOpis: 'Każdy mebel jest inny, więc o cenę zapytaj przez telefon albo mailem.',
  cennik: [
    { id: 'naprawa', nazwa: 'Naprawa', uslugi: [
      { nazwa: 'Zwalczanie owadów żerujących w drewnie', ceny: [] }, { nazwa: 'Uzupełnianie ubytków', opis: 'W drewnie i okleinach', ceny: [] },
      { nazwa: 'Fornirowanie', ceny: [] }, { nazwa: 'Dorabianie brakujących elementów', opis: 'Także rzeźbionych', ceny: [] }, { nazwa: 'Renowacja starych maszyn do szycia', ceny: [] }] },
    { id: 'wykonczenie', nazwa: 'Wykończenie', uslugi: [{ nazwa: 'Politurowanie', ceny: [] }, { nazwa: 'Woskowanie', ceny: [] }] },
    { id: 'male', nazwa: 'Małe meble na zamówienie', uslugi: [{ nazwa: 'Ramy luster', ceny: [] }, { nazwa: 'Szafki', ceny: [] }, { nazwa: 'Szkatułki', ceny: [] }] },
  ],
  onas: {
    menu: 'O mnie',
    tytul: 'Nazywam się Marcin Zając',
    tekst: ['Ukończyłem Państwowe Studium Renowacji Mebli Zabytkowych. Mam własną pracownię, w której odnawiam meble i sam robię szkatułki.'],
    lista: ['Tradycyjne techniki stolarskie', 'Politura, wosk i fornir', 'Elementy rzeźbione'],
  },
  wstawka: { tytul: 'Zobacz moje prace', tekst: 'Zdjęcia odnowionych mebli wrzucam na Facebooka.', link: ['Otwórz Facebooka', firma.profile[1][1]] },
  kontakt: { adres: 'Marcin Zając<br>Tarnów', uwaga: firma.uwaga, linki: [[firma.telefon, firma.cta.href], ...firma.profile] },
  stopka: firma.stopka,
  autorzy: firma.autorzy.slice(1),
})
