import { wybor } from '../src/wybor.js'
import { firma } from '../src/firmy/drewalt.js'

wybor({
  strona: firma.strona,
  nazwa: 'Drewalt',
  branza: 'Wiaty, altany i zadaszenia z drewna, Tarnów',
  img: 'drewalt',
  profil: ['Profil firmy na Facebooku', firma.profile[1][1]],
  wersje: [
    { folder: '1-ogolna', nazwa: 'Ogólna', opis: 'Klasyczny układ: usługi, oferta i kontakt po kolei.', mocna: 'Najszybciej znaleźć w niej telefon i zakres prac.', kolory: ['#ffffff', '#eceff0', '#1b2430', '#142c4c'] },
    { folder: '2-cien', nazwa: 'Cień', opis: 'Duże zdjęcia wiat, altan i zadaszeń, a obok spokojny tekst. Klasyczna strona dobrej firmy stolarskiej.', mocna: 'Realizacje robią całą robotę i od razu widać skalę konstrukcji.', kolory: ['#f6f7f5', '#142c4c', '#9b5e2e', '#dde3e6'] },
    { folder: '3-lamele', nazwa: 'Lamele', opis: 'Żaluzja z desek na cały ekran. Otwierasz lamele i widać, co jest po drugiej stronie.', mocna: 'Pokazuje w dwie sekundy to, co wyróżnia zabudowy Drewaltu.', kolory: ['#2a1a12', '#c98b52', '#f2e8da', '#bfe0f2'] },
    { folder: '4-dookola-domu', nazwa: 'Dookoła domu', opis: 'Spacer wokół domu: podjazd, wejście, taras, ogród. W każdym miejscu stoi coś, co zrobił Drewalt.', mocna: 'Klient widzi swój dom i od razu wie, gdzie czegoś brakuje.', kolory: ['#e6edd9', '#26402b', '#c9481c', '#fffdf5'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Drewalt. Dane i zdjęcia z profili firmy na Facebooku i Instagramie, stan na 30.12.2026.',
})
