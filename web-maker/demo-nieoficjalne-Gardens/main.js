import { wybor } from '../src/wybor.js'
import { firma } from '../src/firmy/gardens.js'

wybor({
  strona: firma.strona,
  nazwa: 'Gardens',
  branza: 'Ogrody i architektura krajobrazu, Dąbrowa Tarnowska',
  img: 'gardens',
  profil: ['Obecna strona firmy', 'https://www.ogrody-gardens.pl/'],
  wersje: [
    { folder: '1-klasyczna', nazwa: 'Klasyczna', opis: 'Obecna strona firmy w nowym wyglądzie: zakres prac, oferta, galeria z filtrami i maszyny.', mocna: 'Stali klienci znajdą tu wszystko to, co znają, tylko czytelniej.', kolory: ['#ffffff', '#eef4ea', '#245a1a', '#f5901e'] },
    { folder: '2-realizacje', nazwa: 'Realizacje', opis: 'Najpierw zdjęcia: ogrody według miejscowości i duża ściana zdjęć.', mocna: 'Klient od razu widzi ogrody zrobione w swojej okolicy.', kolory: ['#eceeea', '#ffffff', '#5a6257', '#161a15'] },
    { folder: '3-przed-i-po', nazwa: 'Przed i po', opis: 'Suwaki pokazują ten sam dom przed pracą i po niej, a zdjęcia z kamery, jak łąka zmienia się w ogród.', mocna: 'Najmocniejszy dowód umiejętności: to samo miejsce przed i po.', kolory: ['#10190f', '#8fce6f', '#ff8a1f', '#ffffff'] },
    { folder: '4-ogolna', nazwa: 'Ogólna', opis: 'Klasyczny układ: usługi, oferta i kontakt po kolei.', mocna: 'Najszybciej znaleźć w niej telefon i zakres prac.', kolory: ['#ffffff', '#eef3e6', '#18210f', '#2c6a1e'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Gardens. Teksty i zdjęcia z ogrody-gardens.pl, stan na 29.12.2026.',
})
