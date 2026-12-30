import { wybor } from '../src/wybor.js'
import { firma } from '../src/firmy/meblarnia.js'

wybor({
  strona: firma.strona,
  nazwa: 'Meblarnia',
  branza: 'Meble loft i konstrukcje ze stali, Niedomice',
  img: 'meblarnia',
  profil: ['Profil firmy na Instagramie', firma.profile[0][1]],
  wersje: [
    { folder: '1-ogolna', nazwa: 'Ogólna', opis: 'Klasyczny układ: usługi, oferta i kontakt po kolei.', mocna: 'Najszybciej znaleźć w niej telefon i zakres prac.', kolory: ['#ffffff', '#eceae4', '#111111', '#7d6320'] },
    { folder: '2-profil', nazwa: 'Profil', opis: 'Jasna, bardzo spokojna strona w stylu katalogu wnętrz. Drzwi, ścianki i stoły na dużych zdjęciach.', mocna: 'Wygląda jak marka, z którą chętnie pracuje architekt wnętrz.', kolory: ['#f8f7f4', '#111111', '#9a7b2f', '#d7d3cb'] },
    { folder: '3-amfilada', nazwa: 'Amfilada', opis: 'Przechodzisz przez złote drzwi i trafiasz do kolejnych pokoi. W każdym czeka inna rzecz od Meblarni.', mocna: 'Najbardziej efektowne wejście ze wszystkich, zrobione z prawdziwych zdjęć firmy.', kolory: ['#e9ded2', '#8c6b1f', '#3a2a33', '#b7c3be'] },
    { folder: '4-na-magnes', nazwa: 'Na magnes', opis: 'Stalowa tablica, na której zdjęcia wiszą na magnesach. Można je przesuwać i zebrać własny zestaw.', mocna: 'Zabawna i od razu mówi: tu pracuje się w stali.', kolory: ['#c7ccce', '#1a1c1e', '#e2231a', '#ffffff'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Meblarnia. Dane i zdjęcia z profili firmy na Facebooku i Instagramie, stan na 30.12.2026.',
})
