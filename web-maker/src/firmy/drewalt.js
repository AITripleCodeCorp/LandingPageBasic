// Drewalt, usługi stolarskie, Tarnów. Dane z Facebooka i Instagrama firmy, stan na 30.12.2026.
export const firma = {
  strona: '/demo-nieoficjalne-Drewalt',
  nazwa: 'Drewalt',
  telefon: '531 783 355',
  email: 'drewalt.tarnow@gmail.com',
  cta: { tekst: 'Zadzwoń do nas', krotko: '531 783 355', href: 'tel:+48531783355' },
  profile: [['drewalt.tarnow@gmail.com', 'mailto:drewalt.tarnow@gmail.com'], ['Facebook', 'https://www.facebook.com/p/Drewalt-Tarn%C3%B3w-100040190322532/']],
  uwaga: 'Jesteśmy z Tarnowa. Opowiedz, co ma stanąć i gdzie.',
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Drewalt. Dane z publicznych źródeł, stan na 30.12.2026. Zdjęcia konstrukcji pochodzą z profili Drewalt na Facebooku i Instagramie.',
}
// Zdjęcia altany, tarasu, donic i zabudowy w zieleni mają 640 px, więc pokazuj je najwyżej na 600 px
export const KONSTRUKCJE = [
  { nazwa: 'Wiaty', opis: 'Na samochód, na drewno albo na stół.', img: 'podjazd', w: 1920, h: 1440, alt: 'Drewniana wiata nad podjazdem, dookoła śnieg' },
  { nazwa: 'Altany', opis: 'Osobny dach w ogrodzie.', img: 'altana', w: 640, h: 640, alt: 'Altana z ciemnym dachem na środku trawnika' },
  { nazwa: 'Zadaszenia', opis: 'Dach nad tarasem albo wejściem.', img: 'ganek', w: 1400, h: 1867, alt: 'Ganek z dachem i balustradą przy białym domu' },
  { nazwa: 'Tarasy', opis: 'Deski i schody do ogrodu.', img: 'taras', w: 640, h: 640, alt: 'Drewniany taras ze schodami' },
  { nazwa: 'Meble ogrodowe', opis: 'Robimy też donice.', img: 'donice', w: 640, h: 640, alt: 'Drewniane donice na trawie' },
  { nazwa: 'Inne', opis: 'Powiedz, czego potrzebujesz.', img: 'w-zieleni', w: 640, h: 640, alt: 'Zabudowa z lamelami wśród krzewów' },
]
