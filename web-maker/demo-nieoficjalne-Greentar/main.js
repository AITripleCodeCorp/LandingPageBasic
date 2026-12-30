import { wybor } from '../src/wybor.js'
import { firma } from '../src/firmy/greentar.js'

wybor({
  strona: firma.strona,
  nazwa: 'Greentar Ogrody',
  branza: 'Projektowanie, budowa i pielęgnacja ogrodów, Koszyce Wielkie',
  img: 'greentar',
  profil: ['Obecna strona firmy', 'http://www.greentar.pl/'],
  wersje: [
    { folder: '1-klasyczna', nazwa: 'Klasyczna', opis: 'Pięć ogrodów ze zdjęciami przed, w trakcie i po, oferta oraz etapy pracy.', mocna: 'Prosty układ z obecnym logo i jego kolorami.', kolory: ['#ffffff', '#edf5ea', '#1f7a35', '#2f8fcf', '#e0b400'] },
    { folder: '2-przed-i-po', nazwa: 'Przed i po', opis: 'Suwak prowadzi przez całą budowę ogrodu, od gołej ziemi do gotowej zieleni.', mocna: 'Klient sam przesuwa i widzi, ile pracy jest za gotowym ogrodem.', kolory: ['#12261a', '#f4c531', '#6cc04a', '#f1f6ec'] },
    { folder: '3-deska-projektowa', nazwa: 'Deska projektowa', opis: 'Rysunek, plan i wizualizacja tego samego ogrodu oraz galeria projektów firmy.', mocna: 'Podkreśla wyróżnik firmy: własne projekty ogrodów.', kolory: ['#e9f0f5', '#16324a', '#ffffff', '#1f5c36'] },
    { folder: '4-caly-rok', nazwa: 'Cały rok', opis: 'Kalendarz pięciu pakietów pielęgnacji, a każda pora roku ma swój kolor.', mocna: 'Najlepiej sprzedaje abonament, czyli stałych klientów.', kolory: ['#b7dc6d', '#1f7a35', '#f7d154', '#d9641e', '#cfe3f2'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Greentar. Zdjęcia, projekty i oferta z greentar.pl, stan na 30.12.2026.',
})
