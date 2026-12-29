import { firma, masaze, kobido, inne, BOOKSY } from '../../src/firmy/thai.js'
import { scena, kadrDlonie, kadrKobido, kadrKapiel } from '../../src/firmy/thai-rysunki.js'
import { ogolna } from '../../src/ogolna.js'

const svg = (okno, tresc) => `<svg viewBox="${okno}" preserveAspectRatio="xMidYMid slice">${tresc}</svg>`
const sila = (n) => masaze.filter((m) => m.sila === n)
ogolna({
  salon: firma.strona,
  nazwa: firma.nazwa,
  tytul: 'Masaże balijskie, tajskie i kobido',
  opis: 'Masujemy całe ciało, twarz i stopy. Delikatnie albo mocno, solo lub we dwoje.',
  cta: firma.cta,
  zdjecie: { alt: 'Rysunek kwiatu lotosu, kamieni i świecy', svg: svg('0 0 1000 1000', scena()) },
  fakty: [['Adres', 'Romanowicza 57/A, Tarnów'], ['Ocena na Booksy', '4,9 z 5, 131 opinii'], ['Od wtorku do czwartku', '10:00–20:00'], ['Od piątku do niedzieli', '11:00–21:00']],
  karty: [
    { grupa: 'srednie', svg: svg('0 0 640 512', kadrDlonie()), opis: 'Klasyczne masaże balijskie, tajskie i ajurwedyjskie.' },
    { grupa: 'kobido', svg: svg('0 0 640 512', kadrKobido()), opis: 'Cztery masaże twarzy, dobrane do skóry.' },
    { grupa: 'inne', svg: svg('0 0 640 512', kadrKapiel()), opis: 'Masaże dla dwojga, stopy i kąpiele w bali.' },
  ],
  cennikOpis: 'Ceny regularne z Booksy. Aktualne promocje zobaczysz przy rezerwacji.',
  cennik: [
    { id: 'srednie', nazwa: 'Masaże klasyczne', uslugi: sila(2) },
    { id: 'delikatne', nazwa: 'Masaże relaksacyjne', uslugi: sila(1) },
    { id: 'mocne', nazwa: 'Masaże mocne', uslugi: sila(3) },
    { id: 'kobido', nazwa: 'Kobido', uslugi: kobido.map((k) => ({ ...k, nazwa: `${k.nazwa}, ${k.efekt.toLowerCase()}` })) },
    { id: 'inne', nazwa: 'Dla dwojga i więcej', uslugi: inne },
  ],
  kontakt: { adres: firma.adres.join('<br>'), godziny: firma.godziny, uwaga: firma.uwaga, linki: [['Pokaż na mapie', firma.mapa], ...firma.profile.filter(([, h]) => h !== BOOKSY)] },
  stopka: firma.stopka,
})
