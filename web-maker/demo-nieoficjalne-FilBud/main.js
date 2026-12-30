import { wybor } from '../src/wybor.js'
import { firma } from '../src/firmy/filbud.js'

wybor({
  strona: firma.strona,
  nazwa: 'FilBud',
  branza: 'Wykończenia wnętrz, Koszyce Małe koło Tarnowa',
  img: 'filbud',
  profil: ['Profil firmy na Facebooku', firma.profile[1][1]],
  wersje: [
    { folder: '1-ogolna', nazwa: 'Ogólna', opis: 'Klasyczny układ: usługi, oferta i kontakt po kolei.', mocna: 'Najszybciej znaleźć w niej telefon i zakres prac.', kolory: ['#ffffff', '#ecebe8', '#262626', '#1e6e78'] },
    { folder: '2-pod-klucz', nazwa: 'Pod klucz', opis: 'Jasna, uporządkowana strona ekipy wykończeniowej, na której pierwsze skrzypce grają gotowe wnętrza.', mocna: 'Od pierwszej sekundy widać prawdziwe realizacje.', kolory: ['#ffffff', '#ecebe8', '#262626', '#1e6e78'] },
    { folder: '3-wzornik', nazwa: 'Wzornik', opis: 'Wachlarz próbek jak ze sklepu z farbami. Każda próbka to kolor z prawdziwej realizacji, po kliknięciu rozsuwa się w zdjęcie.', mocna: 'Klient bawi się kolorami i przy okazji ogląda realizacje.', kolory: ['#1f6b78', '#b59a80', '#a3652a', '#2e3b2c'] },
    { folder: '4-wlacz-swiatlo', nazwa: 'Włącz światło', opis: 'Ostatni moment remontu: naciskasz włącznik i gotowe wnętrze się rozświetla.', mocna: 'Jeden prosty gest, który każdy pamięta, a na zdjęciach są prawdziwe realizacje.', kolory: ['#24252b', '#fff6e4', '#f4b63f', '#2b4fc2'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy FilBud. Dane i zdjęcia z profilu FilBud na Facebooku, Map Google i Lento, stan na 30.12.2026.',
})
