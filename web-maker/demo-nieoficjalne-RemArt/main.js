import { wybor } from '../src/wybor.js'
import { firma } from '../src/firmy/remart.js'

wybor({
  strona: firma.strona,
  nazwa: 'Rem-Art',
  branza: 'Remonty łazienek i wykończenia wnętrz, Tarnów',
  img: 'remart',
  profil: ['Obecna strona firmy', 'https://rem-art.eu/'],
  wersje: [
    { folder: '1-klasyczna', nazwa: 'Klasyczna', opis: 'Trzy łazienki od razu na górze, potem realizacje w zakładkach, usługi i przebieg remontu.', mocna: 'Wszystko na swoim miejscu, telefon widać od pierwszej sekundy.', kolory: ['#ffffff', '#eeeef8', '#2a2996', '#17172b'] },
    { folder: '2-jedna-lazienka', nazwa: 'Jedna łazienka', opis: 'Spacer po jednej realizacji: siedem miejsc, a zdjęcie zmienia się razem z opisem.', mocna: 'Pokazuje dokładność pracy, a nie tylko ładny efekt.', kolory: ['#f3f0ea', '#e4ddd0', '#7d4f17', '#2c2823'] },
    { folder: '3-trzy-lazienki', nazwa: 'Trzy łazienki', opis: 'Klient wybiera łazienkę w swoim stylu, a cała strona przejmuje jej kolory.', mocna: 'Klient od razu mówi, co mu się podoba, i rozmowa jest prostsza.', kolory: ['#ece7de', '#8a5a17', '#34373a', '#351710', '#f08d42'] },
    { folder: '4-z-bliska', nazwa: 'Z bliska', opis: 'Żółte punkty na zdjęciu przybliżają detal: wnęki, światło, umywalkę, prysznic.', mocna: 'Najlepsza do pokazania klientowi na telefonie podczas rozmowy.', kolory: ['#211f78', '#ffd84a', '#ffffff', '#17154f'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Rem-Art. Zdjęcia i zakres prac z profilu firmy na Oferteo, stan na 30.12.2026.',
})
