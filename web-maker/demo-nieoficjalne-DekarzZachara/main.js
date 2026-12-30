import { wybor } from '../src/wybor.js'
import { firma } from '../src/firmy/zachara.js'

wybor({
  strona: firma.strona,
  nazwa: 'Michał Zachara',
  branza: 'Usługi dekarskie, Mokrzyska koło Brzeska',
  img: 'zachara',
  profil: ['Profil firmy na daibau.pl', firma.profile[0][1]],
  wersje: [
    { folder: '1-ogolna', nazwa: 'Ogólna', opis: 'Klasyczny układ: usługi, oferta i kontakt po kolei.', mocna: 'Najszybciej znaleźć w niej telefon i zakres prac.', kolory: ['#ffffff', '#f4f2ed', '#23292c', '#a4512b'] },
    { folder: '2-kalenica', nazwa: 'Kalenica', opis: 'Spokojna, elegancka strona firmy dekarskiej: duże zdjęcia, jasny podział usług i telefon zawsze pod ręką.', mocna: 'Wygląda jak strona dużej, sprawdzonej firmy.', kolory: ['#f4f2ed', '#23292c', '#a4512b', '#d9d3c7'] },
    { folder: '3-z-gory-na-dol', nazwa: 'Z góry na dół', opis: 'Strona schodzi z dachu: od komina, przez kalenicę i połać, aż do rynny i ziemi.', mocna: 'Klient przy okazji uczy się, z czego składa się dach i o co zapytać.', kolory: ['#bfd9ea', '#f7f4ec', '#1d2b36', '#d2502a'] },
    { folder: '4-ulica', nazwa: 'Ulica', opis: 'Rząd domów na jednej ulicy. Każdy dom to inna sprawa: nowy dach, przeciek, stare pokrycie, okno albo rynny.', mocna: 'Klient od razu znajduje swój przypadek i wie, co powiedzieć przez telefon.', kolory: ['#efe3d0', '#7a2e2a', '#5e7f8c', '#e0b15a'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Michał Zachara. Dane i zdjęcia realizacji z Map Google i daibau.pl, stan na 30.12.2026. Pozostałe zdjęcia są poglądowe, autorzy są podani w stopce każdej propozycji.',
})
