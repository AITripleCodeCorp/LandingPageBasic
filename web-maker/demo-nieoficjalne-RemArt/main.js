import { wybor } from '../src/wybor.js'
import { firma } from '../src/firmy/remart.js'

wybor({
  strona: firma.strona,
  nazwa: 'Rem-Art',
  branza: 'Remonty łazienek i wykończenia wnętrz, Tarnów',
  img: 'remart',
  profil: ['Obecna strona firmy', 'https://rem-art.eu/'],
  wersje: [
    { folder: '1-trzy-lazienki', nazwa: 'Trzy łazienki', opis: 'Klient wybiera łazienkę w swoim stylu, a cała strona przejmuje jej kolory.', mocna: 'Klient od razu mówi, co mu się podoba, i rozmowa jest prostsza.', kolory: ['#ece7de', '#8a5a17', '#34373a', '#351710', '#f08d42'] },
    { folder: '2-kafelki', nazwa: 'Kafelki', opis: 'Najważniejsze rzeczy od razu na pierwszym ekranie, a zdjęcia do wyboru: wanny, prysznice, umywalki, światło, ściany.', mocna: 'Klient szybko znajduje to, czego szuka, bez długiego przewijania.', kolory: ['#e6e8ee', '#ffffff', '#2a2996', '#15162a'] },
    { folder: '3-klasyczna', nazwa: 'Klasyczna', opis: 'Dwie łazienki na cały ekran, potem trzy duże realizacje, usługi i przebieg remontu.', mocna: 'Zdjęcia robią wrażenie od pierwszej sekundy, a układ każdy zna.', kolory: ['#ffffff', '#17172b', '#2a2996', '#55556a'] },
    { folder: '4-duzy-format', nazwa: 'Duży format', opis: 'Ogromne napisy i duże zdjęcia, które przesuwa się palcem albo strzałką.', mocna: 'Najbardziej wyróżnia firmę i wygodnie pokazuje zdjęcia na telefonie.', kolory: ['#10231f', '#e9efe0', '#f0c36a', '#b3c2b4'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Rem-Art. Zdjęcia i zakres prac z profilu firmy na Oferteo, stan na 30.12.2026.',
})
