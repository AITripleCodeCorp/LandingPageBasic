import { wybor } from '../src/wybor.js'
import { booksy, firma } from '../src/firmy/piekna.js'

wybor({
  strona: firma.strona,
  nazwa: firma.nazwa,
  branza: 'Salon groomerski dla psów i kotów, Tarnów',
  img: 'piekna',
  profil: ['Profil salonu na Booksy', booksy],
  wersje: [
    { folder: '1-ogolna', nazwa: 'Ogólna', opis: 'Klasyczny układ: usługi, cennik i kontakt po kolei.', mocna: 'Najszybciej znaleźć w niej cenę i termin.', kolory: ['#ffffff', '#f6e4de', '#14164f', '#1b1c3f'] },
    { folder: '2-bez-pospiechu', nazwa: 'Bez pośpiechu', opis: 'Elegancka, spokojna strona salonu na dużych zdjęciach prawdziwych podopiecznych.', mocna: 'Wygląda jak dobry salon, któremu bez wahania powierza się psa, a cennik czyta się w minutę.', kolory: ['#f6e4de', '#14164f', '#ffffff', '#8b969b'] },
    { folder: '3-kapiel', nazwa: 'Kąpiel', opis: 'Pies stoi w pianie na cały ekran. Spłukujesz ją palcem, suszysz krople i widzisz go po wizycie.', mocna: 'Klient przechodzi całą wizytę w pół minuty i sam odkrywa efekt na prawdziwym zdjęciu z salonu.', kolory: ['#bfe6e1', '#0c3b47', '#ffffff', '#ff8a6b'] },
    { folder: '4-futro', nazwa: 'Futro', opis: 'Wielkie słowa porośnięte futrem. Czeszesz je, strzyżesz, trymujesz i suszysz, a przy każdym jest usługa i cennik.', mocna: 'Każda usługa tłumaczy się pod palcem, a imię własnego pupila z futra chce się od razu pokazać znajomym.', kolory: ['#2a4fa0', '#b5563a', '#f4eee4', '#23262e'] },
  ],
  stopka: firma.stopka,
})
