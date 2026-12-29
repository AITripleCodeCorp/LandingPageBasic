import { bezSierot } from '../../src/firma.js'
import { firma, rozmiary, pakiety, szczeniak, koty, booksy } from '../../src/firmy/piekna.js'
import { pies, psy, szczenie, rzad } from '../../src/firmy/piekna-psy.js'
import { ogolna } from '../../src/ogolna.js'

const STYL = '<style>.pies{color:#8a2f5a}.pies .cien{color:#6d2246;fill:#6d2246;stroke:#6d2246}.pies .oko,.pies .nos{fill:#2b1722}</style>'
const karta = (p, w) => `<svg viewBox="${w}">${STYL}${pies(p)}</svg>`

ogolna({
  salon: firma.strona,
  nazwa: firma.nazwa,
  tytul: 'Salon groomerski dla psów i kotów w Tarnowie',
  opis: 'Strzygę, trymuję i wyczesuję przy ulicy Klikowskiej. Najważniejsze jest dla mnie samopoczucie psa, a nie tempo pracy.',
  cta: firma.cta,
  zdjecie: { alt: 'Rysunek dwóch psów, małego i dużego', svg: `<svg viewBox="-70 -330 470 470">${STYL}<g transform="translate(130 60)">${pies(psy.duzy)}</g><g transform="translate(-10 60)">${pies(psy.mini)}</g><path d="M-70 62h470v90h-470z" fill="#ecd3da"/></svg>` },
  fakty: [['Adres', 'Klikowska 4/1, Tarnów'], ['Ocena na Booksy', '5,0 z 24 opinii'], ['Telefon', firma.telefon], ['Na miejscu', 'Parking i wentylacja']],
  karty: [
    { grupa: 'mini', svg: karta(psy.mini, '-60 -150 230 184'), opis: 'Maltańczyk, chihuahua, shih tzu, york, pomeranian.' },
    { grupa: 'szczeniak', svg: karta(szczenie, '-62 -166 230 184'), opis: 'Spokojnie oswajam z salonem, od 8. tygodnia życia.' },
    { grupa: 'duzy', svg: karta(psy.duzy, '-90 -290 400 320'), opis: 'Samoyed, owczarek niemiecki, husky, berneńczyk.' },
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
