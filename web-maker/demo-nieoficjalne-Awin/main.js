import { wybor } from '../src/wybor.js'
import { firma } from '../src/firmy/awin.js'

wybor({
  strona: firma.strona,
  nazwa: 'Awin',
  branza: 'Kuchnie na wymiar i sprzęt AGD, Tarnów',
  img: 'awin',
  profil: ['Obecna strona firmy', 'https://www.awin.pl/'],
  wersje: [
    { folder: '1-klasyczna', nazwa: 'Klasyczna', opis: 'Dwadzieścia kuchni z filtrem kolorów, oferta, przebieg prac i marki sprzętu.', mocna: 'Obecna oferta i kuchnie z galerii firmy, tylko dużo czytelniej.', kolory: ['#ffffff', '#eef2f8', '#26367f', '#1c2036'] },
    { folder: '2-album-kuchni', nazwa: 'Album kuchni', opis: 'Dziewięć kuchni jak rozkładówki w albumie, każda na tle w swoim kolorze.', mocna: 'Zdjęcia grają główną rolę i widać, jak różne kuchnie robi firma.', kolory: ['#a50f1d', '#a4c93a', '#8f3f22', '#ffd591', '#15181c'] },
    { folder: '3-zajrzyj-do-szafek', nazwa: 'Zajrzyj do szafek', opis: 'Ściana szafek, które się otwierają, a w środku są zdjęcia prawdziwych szuflad i koszy.', mocna: 'Pokazuje to, czego nie widać na zwykłych zdjęciach kuchni.', kolory: ['#dfe8ea', '#fbfbf8', '#6b4128', '#17242b'] },
    { folder: '4-dobierz-kuchnie', nazwa: 'Dobierz kuchnię', opis: 'Klient wybiera kolor frontów i blat, a strona pokazuje kuchnie, które firma już tak zrobiła.', mocna: 'Klient dzwoni z konkretnym przykładem w ręku.', kolory: ['#2f2350', '#f2c21a', '#ffffff', '#231940'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Awin. Zdjęcia kuchni i oferta z awin.pl, stan na 30.12.2026.',
})
