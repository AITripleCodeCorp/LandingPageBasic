import { wybor } from '../src/wybor.js'
import { BOOKSY, firma } from '../src/bialecki.js'

wybor({
  strona: firma.strona,
  nazwa: 'Masaż u Bialeckiego',
  branza: 'Gabinet masażu przy Targowej 9/3, Tarnów',
  img: 'bialecki',
  profil: ['Profil gabinetu na Booksy', BOOKSY],
  wersje: [
    { folder: '1-ogolna', nazwa: 'Ogólna', opis: 'Klasyczny układ: usługi, cennik, opinie i kontakt po kolei.', mocna: 'Najszybciej znaleźć w niej ceny i wolny termin.', kolory: ['#ffffff', '#f3ece2', '#1b2a2b', '#1f3a3d'] },
    { folder: '2-targowa-9', nazwa: 'Targowa 9', opis: 'Jasna, spokojna strona gabinetu: prawdziwe wnętrze, prawdziwa osoba i przejrzysty cennik.', mocna: 'Od pierwszej sekundy wiadomo, do kogo i dokąd się przychodzi.', kolory: ['#faf6f0', '#1f3a3d', '#c08a5a', '#e8ded0'] },
    { folder: '3-na-brzuchu-na-plecach', nazwa: 'Na brzuchu, na plecach', opis: 'Wybierasz, jak chcesz się położyć, a strona pokazuje pasujące masaże i ceny.', mocna: 'Prosty wybór zamiast długiej listy nazw, których klient nie zna.', kolory: ['#14212b', '#fff3e0', '#e08e45', '#2c4250'] },
    { folder: '4-film', nazwa: 'Film', opis: 'Strona jak spokojny film o jednej wizycie. Na dole kadru napisy, a w nich prawdziwe słowa klientów.', mocna: 'Opinie z Booksy czyta się tu jak dialogi, a nie jak ramkę z gwiazdkami.', kolory: ['#5a1f2b', '#f7d9cf', '#fff8f2', '#d96c4a'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona gabinetu. Ceny i opinie z Booksy, stan na 29.12.2026.',
})
