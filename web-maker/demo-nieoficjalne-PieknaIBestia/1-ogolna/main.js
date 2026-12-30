import { bezSierot } from '../../src/firma.js'
import { firma, rozmiary, pakiety, szczeniak, koty, booksy } from '../../src/firmy/piekna.js'
import { ogolna } from '../../src/ogolna.js'

ogolna({
  salon: firma.strona,
  nazwa: firma.nazwa,
  tytul: 'Salon groomerski dla psów i kotów w Tarnowie',
  opis: 'Strzygę, trymuję i wyczesuję przy ulicy Klikowskiej. Najważniejsze jest dla mnie samopoczucie psa, a nie tempo pracy.',
  cta: firma.cta,
  zdjecie: { img: 'piekna/bialy-pies-kwadrat.webp', alt: 'Biały pies z czarną łatą na stole w moim salonie, po czesaniu' },
  fakty: [['Adres', 'Klikowska 4/1, Tarnów'], ['Ocena na Booksy', '5,0 z 24 opinii'], ['Telefon', firma.telefon], ['Na miejscu', 'Parking i wentylacja']],
  karty: [
    { grupa: 'mini', img: 'piekna/york.webp', alt: 'Mały brązowy pies ze spinką na stole', opis: 'Maltańczyk, chihuahua, shih tzu, york, pomeranian.' },
    { grupa: 'duzy', img: 'piekna/karta-husky.webp', alt: 'Duży rudo-biały pies na stole w moim salonie', opis: 'Samoyed, owczarek niemiecki, husky, berneńczyk.' },
    { grupa: 'koty', img: 'piekna/karta-kot.webp', alt: 'Szary kot leży spokojnie na stole po wyczesywaniu', opis: 'Krótkowłose i długowłose.' },
  ],
  cenyOd: true,
  cennikOpis: `Cena końcowa zależy od stanu sierści. Standard: ${pakiety.Standard[0].toLowerCase()}${pakiety.Standard.slice(1)} Premium: ${pakiety.Premium[0].toLowerCase()}${pakiety.Premium.slice(1)}`,
  cennik: [
    ...rozmiary.map((r) => ({ id: r.id, nazwa: bezSierot(`Pies ${r.nazwa.toLowerCase()}, ${r.waga}`), uslugi: r.zabiegi.map((z) => ({ nazwa: z.nazwa, ceny: z.ceny.length > 1 ? [['Standard', z.ceny[0]], ['Premium', z.ceny[1]]] : [[null, z.ceny[0]]] })) })),
    { id: 'szczeniak', nazwa: 'Wizyta adaptacyjna szczeniaka', uslugi: szczeniak.map(([w, zl], i) => ({ nazwa: `Szczeniak ${w}`, ceny: [[[60, 90, 120][i], zl]] })) },
    { id: 'koty', nazwa: 'Koty', uslugi: koty.map(([nazwa, zl, czas]) => ({ nazwa, ceny: [[czas, zl]] })) },
  ],
  onas: {
    menu: 'O mnie',
    tytul: 'Nazywam się Aleksandra Rzepecka',
    img: 'piekna/aleksandra.webp', alt: 'To ja, Aleksandra Rzepecka, z psem',
    tekst: ['Przyjmuję psy wszystkich ras oraz koty. Pracuję bez pośpiechu, a kosmetyki i sprzęt dobieram do konkretnego psa.'],
    lista: ['Dezynfekcja stanowiska po każdej wizycie', 'Wentylacja', 'Parking'],
  },
  wstawka: { tytul: 'Pierwszy raz u groomera?', tekst: 'Na wizytę adaptacyjną zabierz książeczkę szczepień, ulubiony smakołyk i ulubioną zabawkę.', link: ['Umów wizytę adaptacyjną', booksy] },
  kontakt: {
    adres: firma.adres.join('<br>'),
    godziny: firma.godziny, uwaga: firma.uwaga,
    linki: [['Pokaż na mapie', firma.mapa], ['Instagram', firma.profile[1][1]], ['Facebook', firma.profile[2][1]]],
  },
  stopka: firma.stopka,
})
