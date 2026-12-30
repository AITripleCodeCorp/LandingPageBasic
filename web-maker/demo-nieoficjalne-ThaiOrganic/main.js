import { wybor } from '../src/wybor.js'
import { BOOKSY } from '../src/thai/dane.js'

wybor({
  strona: '/demo-nieoficjalne-ThaiOrganic',
  nazwa: 'Thai Organic',
  branza: 'Masaże balijskie, tajskie i kobido, Tarnów',
  img: 'thai',
  profil: ['Zobacz na Booksy', BOOKSY],
  wersje: [
    { folder: '1-klasyczna', nazwa: 'Klasyczna', opis: 'Jasna strona salonu z masażami, kobido, zdjęciami wnętrz i pełnym cennikiem po kolei.', mocna: 'Najszybciej znaleźć w niej masaż, cenę i rezerwację.', kolory: ['#ffffff', '#f1f6e8', '#17703f', '#a4cc39'] },
    { folder: '2-zajrzyj-do-srodka', nazwa: 'Zajrzyj do środka', opis: 'Najpierw zdjęcia: bambus, żywe rośliny, drewniana bala i wizyta pokazana od progu.', mocna: 'Klient widzi, jak wygląda salon, zanim się umówi.', kolory: ['#0d2c1e', '#143f2c', '#c9e265', '#ffffff'] },
    { folder: '3-kobido', nazwa: 'Kobido', opis: 'Klient wybiera, jaką ma skórę, a narysowana twarz pokazuje pasujący masaż kobido i jego ruchy.', mocna: 'Wyróżnia usługę, której większość salonów nie potrafi wytłumaczyć.', kolory: ['#ffc4cf', '#fff0f3', '#e03d74', '#7c1238'] },
    { folder: '4-uloz-wizyte', nazwa: 'Ułóż wizytę', opis: 'Klient mówi, czego dziś potrzebuje, wybiera masaż i czas, a strona od razu podaje cenę.', mocna: 'Prowadzi za rękę kogoś, kto nie zna nazw masaży.', kolory: ['#1c1310', '#2a1d17', '#f0a35e', '#ffffff'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona salonu Thai Organic. Dane i zdjęcia z Booksy i thaiorganic.pl, stan na 30.12.2026.',
})
