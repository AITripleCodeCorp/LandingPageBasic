import { wybor } from '../src/wybor.js'
import { firma } from '../src/firmy/mk.js'

wybor({
  strona: firma.strona,
  nazwa: 'M.K Ogrody',
  branza: 'Zakładanie i pielęgnacja ogrodów, Tarnów',
  img: 'mk',
  profil: ['Profil w Google', 'https://www.google.com/maps/search/?api=1&query=Firma+ogrodnicza+M.K+ogrody+Tarn%C3%B3w'],
  wersje: [
    { folder: '1-klasyczna', nazwa: 'Klasyczna', opis: 'Zdjęcie ogrodu na cały ekran, potem zakres prac, porada i galeria.', mocna: 'Spokojna i elegancka, każdy od razu wie, gdzie co jest.', kolory: ['#ffffff', '#e3ebda', '#35581f', '#1d2a17'] },
    { folder: '2-rosnie', nazwa: 'Tu rośnie ogród', opis: 'Na dole ekranu wyrasta trawa, kołysze się i odchyla od kursora. Zdjęcia odsłaniają się od ziemi w górę.', mocna: 'Najbardziej zapada w pamięć, a animacja nie przeszkadza w czytaniu.', kolory: ['#bfe0f3', '#2c6424', '#ffd23f', '#ffffff'] },
    { folder: '3-co-zrobic', nazwa: 'Co zrobić?', opis: 'Klient wybiera pracę, a strona pokazuje zdjęcie i podpowiada, o czym powiedzieć przez telefon.', mocna: 'Klient dzwoni przygotowany, więc rozmowa jest krótsza.', kolory: ['#123526', '#cbe46e', '#f7faef', '#b9ccbb'] },
    { folder: '4-realizacje', nazwa: 'Realizacje', opis: 'Zdjęcia na pierwszym planie: panele, które się rozszerzają, lista prac ze zdjęciami i cała galeria. Niżej krótkie opinie klientów.', mocna: 'Klient najpierw widzi efekty pracy, a dopiero potem czyta.', kolory: ['#e8edef', '#8c2f18', '#1a1f22', '#535d62'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy M.K Ogrody. Zdjęcia, opinie i godziny z Map Google, stan na 30.12.2026.',
})
