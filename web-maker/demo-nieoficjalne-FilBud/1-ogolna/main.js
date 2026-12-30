import { firma, uslugi as u } from '../../src/firmy/filbud.js'
import { ogolna } from '../../src/ogolna.js'

const poz = ([nazwa, opis]) => ({ nazwa, opis, ceny: [] })
ogolna({
  salon: firma.strona,
  nazwa: 'FilBud',
  tytul: 'Wykończymy Twoje wnętrze',
  opis: 'Malujemy, kładziemy panele, robimy sufity i łazienki. W Tarnowie i okolicy.',
  cta: firma.cta,
  zdjecie: { img: 'filbud/okno-kwadrat.webp', alt: 'Łazienka z wanną, płytkami jak drewno i oknem, nasza realizacja' },
  fakty: [['Telefon', firma.telefon], ['Adres', 'Koszyce Małe koło Tarnowa'], ['Gdzie pracujemy', 'Tarnów i okolice'], ['Ocena w Google', '4,7 z 5, 26 opinii']],
  karty: [
    { grupa: 'sciany', img: 'filbud/krata-sciana.webp', alt: 'Pokój z tapetą w kratę', opis: 'Gładzie, farba i tapety.' },
    { grupa: 'podlogi', img: 'filbud/jodelka.webp', alt: 'Podłoga w jodełkę', opis: 'Panele i równe wylewki.' },
    { grupa: 'lazienki', img: 'filbud/bezowa-szafka.webp', alt: 'Beżowa łazienka z szafką i prysznicem', opis: 'Od baterii po cały remont.' },
  ],
  cennik: [
    { id: 'sciany', nazwa: 'Ściany', uslugi: [u.malowanie, u.gladzie, u.tapety].map(poz) },
    { id: 'zabudowa', nazwa: 'Zabudowa i sufity', uslugi: [u.zabudowa, u.sufity].map(poz) },
    { id: 'podlogi', nazwa: 'Podłogi', uslugi: [u.panele, u.wylewki].map(poz) },
    { id: 'lazienki', nazwa: 'Łazienki i instalacje', uslugi: [u.lazienki, u.instalacje].map(poz) },
  ],
  kontakt: { adres: firma.adres.join('<br>'), uwaga: firma.uwaga, linki: [['Pokaż na mapie', firma.mapa], ...firma.profile] },
  stopka: firma.stopka,
})
