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
    { folder: '3-czyja-to-siersc', nazwa: 'Czyja to sierść?', opis: 'Najpierw widzisz kupkę wyczesanej sierści, potem okazuje się, czyja jest. Krótka zgadywanka na prawdziwych zdjęciach z salonu.', mocna: 'Rozśmiesza, zostaje w pamięci i pokazuje efekt lepiej niż słowa.', kolory: ['#9c4326', '#f3eadf', '#2b2320', '#2456a6'] },
    { folder: '4-wszyscy-patrza', nazwa: 'Wszyscy patrzą', opis: 'Rząd psich portretów z oczami na jednej linii. Ruszasz kursorem, a one odwracają głowy w Twoją stronę.', mocna: 'Nie da się przejść obojętnie, a przycisk rezerwacji dosłownie ściąga na siebie wzrok.', kolory: ['#fbe7a6', '#1f3f9a', '#ffffff', '#c8452f'] },
  ],
  stopka: firma.stopka,
})
