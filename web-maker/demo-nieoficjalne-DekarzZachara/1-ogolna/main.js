import { firma, uslugi as u } from '../../src/firmy/zachara.js'
import { ogolna } from '../../src/ogolna.js'

const poz = ([nazwa, opis]) => ({ nazwa, opis, ceny: [] })
ogolna({
  salon: firma.strona,
  nazwa: 'Michał Zachara, dekarz',
  tytul: 'Budujemy i naprawiamy dachy',
  opis: 'Konstrukcje, pokrycia, blacharstwo i rynny. Pracujemy w całej Małopolsce.',
  cta: firma.cta,
  zdjecie: { img: 'zachara/dekarz-kwadrat.webp', alt: 'Dekarz na kalenicy dachu z ceglastej dachówki, zdjęcie poglądowe' },
  fakty: [['Telefon', firma.telefon], ['Adres', 'Mokrzyska koło Brzeska'], ['Godziny', 'Pon.–pt. 7:00–17:00'], ['Ocena w Google', '5,0 z 5, 30 opinii']],
  karty: [
    { grupa: 'konstrukcje', img: 'zachara/wiezba.webp', alt: 'Drewniana więźba od środka, zdjęcie poglądowe', opis: 'Więźba i prace ciesielskie.' },
    { grupa: 'pokrycia', img: 'zachara/kalenica-i-komin.webp', alt: 'Dachówka i kalenica z kominem, realizacja firmy', opis: 'Dachówka, blacha i dachy płaskie.' },
    { grupa: 'wykonczenie', img: 'zachara/rynna-gora.webp', alt: 'Rynna i rura spustowa pod okapem, zdjęcie poglądowe', opis: 'Obróbki, okna dachowe i odpływ wody.' },
  ],
  cennik: [
    { id: 'konstrukcje', nazwa: 'Konstrukcje', uslugi: [u.konstrukcje].map(poz) },
    { id: 'pokrycia', nazwa: 'Pokrycia', uslugi: [u.pokrycia, u.blacha, u.plaskie].map(poz) },
    { id: 'wykonczenie', nazwa: 'Blacharstwo i rynny', uslugi: [u.obrobki, u.okna, u.rynny].map(poz) },
    { id: 'remonty', nazwa: 'Naprawy', uslugi: [u.remonty].map(poz) },
  ],
  wstawka: { tytul: 'Dach przecieka?', tekst: 'Zadzwoń i powiedz, gdzie pojawia się woda.', link: [firma.telefon, firma.cta.href] },
  kontakt: { adres: firma.adres.join('<br>'), godziny: firma.godziny, uwaga: firma.uwaga, linki: [['Pokaż na mapie', firma.mapa], ...firma.profile] },
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Michał Zachara. Dane z Map Google i daibau.pl, stan na 29.12.2026. Zdjęcie przy pokryciach pochodzi z profilu firmy na daibau.pl, pozostałe są poglądowe i nie pokazują jej realizacji.',
  autorzy: firma.autorzy.filter(([co]) => ['dekarz na kalenicy', 'więźba', 'rynna'].includes(co)),
})
