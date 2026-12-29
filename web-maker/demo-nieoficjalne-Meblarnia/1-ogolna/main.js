import { firma } from '../../src/firmy/meblarnia.js'
import { ogolna } from '../../src/ogolna.js'

const poz = (nazwa) => ({ nazwa, ceny: [] })
const obraz = (n, alt) => ({ img: `meblarnia/${n}.webp`, alt })

ogolna({
  salon: firma.strona,
  nazwa: 'Meblarnia, Niedomice',
  tytul: 'Meble loft i konstrukcje ze stali',
  opis: 'Łączymy stal z drewnem. Robimy meble na wymiar, stelaże, ścianki loftowe, schody i barierki.',
  cta: firma.cta,
  zdjecie: obraz('jadalnia', 'Rysunek stołu z krzesłami i regału ze stali i drewna'),
  fakty: [['Telefon', firma.telefon], ['Gdzie jesteśmy', 'Niedomice koło Tarnowa'], ['Robimy', 'Na wymiar'], ['Realizacje', 'Na Instagramie']],
  karty: [
    { grupa: 'meble', ...obraz('stolik', 'Rysunek stolika kawowego'), opis: 'Stoły, stoliki kawowe, krzesła i meble loft.' },
    { grupa: 'scianki', ...obraz('scianka', 'Rysunek ścianki loftowej z otwartymi drzwiami'), opis: 'Stalowe podziały i światło w całym mieszkaniu.' },
    { grupa: 'schody', ...obraz('schody', 'Rysunek schodów z barierką'), opis: 'Stalowa konstrukcja i barierka z jednego warsztatu.' },
  ],
  cennikOpis: 'O cenę zapytaj przez telefon, zależy od wymiarów i materiału.',
  cennik: [
    { id: 'meble', nazwa: 'Meble', uslugi: ['Stoły', 'Stoliki kawowe', 'Krzesła', 'Meble w stylu loft', 'Meble na wymiar'].map(poz) },
    { id: 'scianki', nazwa: 'Ścianki loftowe', uslugi: ['Ścianki loftowe'].map(poz) },
    { id: 'schody', nazwa: 'Schody i barierki', uslugi: ['Schody', 'Barierki'].map(poz) },
    { id: 'stal', nazwa: 'Sama stal', uslugi: ['Konstrukcje stalowe do mebli', 'Metaloplastyka'].map(poz) },
  ],
  onas: { menu: 'O nas', tytul: 'Stal i drewno w jednym warsztacie', tekst: ['Zajmujemy się metaloplastyką i meblami na wymiar. Stelaż, stół, ścianka, barierka i schody powstają w jednym miejscu, więc mogą do siebie pasować.'], lista: [] },
  wstawka: { tytul: 'Masz blat i szukasz nóg?', tekst: 'Zrobimy samą konstrukcję stalową. Zadzwoń i podaj wymiary.', link: [firma.telefon, firma.cta.href] },
  kontakt: { adres: 'Niedomice, 33-132', uwaga: 'Nasze realizacje zobaczysz na Instagramie i Facebooku.', linki: [[firma.telefon, firma.cta.href], ...firma.profile] },
  stopka: firma.stopka,
})
