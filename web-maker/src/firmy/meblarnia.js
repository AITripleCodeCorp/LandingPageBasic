// Meblarnia, Niedomice koło Tarnowa. Dane z Facebooka i Instagrama firmy, stan na 30.12.2026.
export const firma = {
  strona: '/demo-nieoficjalne-Meblarnia',
  nazwa: 'Meblarnia',
  telefon: '501 458 595',
  cta: { tekst: 'Zadzwoń do Meblarni', krotko: '501 458 595', href: 'tel:+48501458595' },
  profile: [['Instagram', 'https://www.instagram.com/meblarnia_tarnow/'], ['Facebook', 'https://www.facebook.com/Meblarnia.Tarnow/']],
  adres: ['33-132 Niedomice', 'koło Tarnowa'],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Meblarnia. Dane z publicznych źródeł, stan na 30.12.2026. Zdjęcia pochodzą z profili Meblarni na Facebooku i Instagramie.',
}

export const KROKI = [
  ['Rysunek', 'Wyślij zdjęcie, szkic albo wymiary.'],
  ['Ustalenia', 'Wybieramy podział, kolor i szkło lub blat.'],
  ['Warsztat', 'Spawamy i malujemy.'],
  ['Montaż', 'Umawiamy odbiór albo montaż.'],
]

// Zdjęcia z Instagrama mają 640 px, więc pokazuj je najwyżej na 600 px. Tylko złote drzwi są duże.
export const RZECZY = {
  'zlote-zamkniete': ['Złote drzwi', 'Zamknięte złote drzwi loftowe na poddaszu', 1400, 1400],
  'zlote-otwarte': ['Złote drzwi', 'Otwarte złote drzwi loftowe na poddaszu', 1400, 1400],
  'zlote-salon': ['Złote drzwi', 'Złote drzwi loftowe do pokoju z pufą i dywanem', 1400, 1400],
  'zlote-uchwyt': ['Uchwyt i szprosy', 'Zbliżenie na uchwyt i szprosy złotych drzwi', 1400, 1400],
  'zlote-wieczor': ['Złote drzwi', 'Złote drzwi loftowe, za szybą ciemny pokój', 1200, 1200],
  szachownica: ['Wejście w kamienicy', 'Czarne drzwi dwuskrzydłowe, za nimi podłoga w szachownicę', 460, 640],
  'czarne-drzwi': ['Czarne drzwi', 'Czarne drzwi loftowe z podziałem na sześć szyb', 410, 640],
  przeszklenie: ['Przeszklenie poddasza', 'Czarne przeszklenie pod skosem dachu', 640, 640],
  stol: ['Stół konferencyjny', 'Długi stół na stalowej podstawie, za oknem zachód słońca', 640, 640],
  'stolik-okragly': ['Stolik okrągły', 'Okrągły stolik na trzech czarnych nogach', 640, 640],
  hokery: ['Hokery', 'Hokery na stalowych nogach przy oknie', 448, 640],
  nogi: ['Podstawa stołu', 'Czarna stalowa podstawa stołu na czterech nogach', 640, 640],
  stelaz: ['Stelaż stołu', 'Czarny stalowy stelaż dużego stołu', 640, 640],
  regal: ['Regał', 'Regał z surowej stali przed malowaniem', 640, 640],
  rama: ['Rama drzwi', 'Rama drzwi z surowej stali przed malowaniem', 640, 640],
}
