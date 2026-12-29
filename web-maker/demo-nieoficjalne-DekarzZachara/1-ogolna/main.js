import { firma, uslugi as u } from '../../src/firmy/zachara.js'
import { ogolna } from '../../src/ogolna.js'

const poz = ([nazwa, opis]) => ({ nazwa, opis, ceny: [] })
ogolna({
  salon: firma.strona,
  nazwa: 'Michał Zachara, dekarz',
  tytul: 'Budujemy i naprawiamy dachy',
  opis: 'Konstrukcje, pokrycia, blacharstwo i rynny. Pracujemy w całej Małopolsce.',
  cta: firma.cta,
  zdjecie: { img: 'zachara/dom.webp', alt: 'Model domu z dachem z ceglastej dachówki' },
  fakty: [['Telefon', firma.telefon], ['Adres', 'Mokrzyska koło Brzeska'], ['Godziny', 'Pon.–pt. 7:00–17:00'], ['Ocena w Google', '5,0 z 5, 30 opinii']],
  karty: [
    { grupa: 'konstrukcje', img: 'zachara/konstrukcja.webp', opis: 'Więźba i prace ciesielskie.' },
    { grupa: 'pokrycia', img: 'zachara/blacha.webp', opis: 'Dachówka, blacha i dachy płaskie.' },
    { grupa: 'wykonczenie', img: 'zachara/rynny.webp', opis: 'Obróbki, okna dachowe i odpływ wody.' },
  ],
  cennik: [
    { id: 'konstrukcje', nazwa: 'Konstrukcje', uslugi: [u.konstrukcje].map(poz) },
    { id: 'pokrycia', nazwa: 'Pokrycia', uslugi: [u.pokrycia, u.blacha, u.plaskie].map(poz) },
    { id: 'wykonczenie', nazwa: 'Blacharstwo i rynny', uslugi: [u.obrobki, u.okna, u.rynny].map(poz) },
    { id: 'remonty', nazwa: 'Naprawy', uslugi: [u.remonty].map(poz) },
  ],
  wstawka: { tytul: 'Dach przecieka?', tekst: 'Zadzwoń i powiedz, gdzie pojawia się woda.', link: [firma.telefon, firma.cta.href] },
  kontakt: { adres: firma.adres.join('<br>'), godziny: firma.godziny, uwaga: firma.uwaga, linki: [['Pokaż na mapie', firma.mapa], ...firma.profile] },
  stopka: firma.stopka,
})
