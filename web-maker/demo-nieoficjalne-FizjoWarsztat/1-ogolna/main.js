import { firma, uslugi, techniki, obszary, szkolenia, znanyLekarz } from '../../src/firmy/tryba.js'
import { ogolna } from '../../src/ogolna.js'

const duza = (t) => t[0].toUpperCase() + t.slice(1)

ogolna({
  salon: firma.strona,
  nazwa: firma.nazwa,
  tytul: 'Fizjoterapia i terapia manualna w Tarnowie',
  opis: 'Przyjmuję dorosłych i dzieci w gabinecie przy ulicy Boya-Żeleńskiego. Prowadzę też wizyty domowe.',
  cta: firma.cta,
  zdjecie: { img: 'tryba/dominika.webp', alt: 'To ja, Dominika Tryba-Doroż, z modelem kręgosłupa w rękach, za mną ryciny anatomiczne' },
  fakty: [['Adres', 'Boya-Żeleńskiego 4A, Tarnów'], ['Wizyta w gabinecie', '150 zł'], ['Wizyta domowa', '200 zł'], ['ZnanyLekarz', '5/5, 9 opinii']],
  zakres: { tytul: 'Z czym możesz do mnie przyjść', grupy: [{ lista: obszary.flatMap((o) => o.lista).map(duza) }] },
  cennik: [{ id: 'wizyty', uslugi: uslugi.map(([nazwa, zl]) => ({ nazwa, ceny: [[null, zl]] })) }],
  onas: {
    menu: 'O mnie',
    tytul: 'Nazywam się Dominika Tryba-Doroż',
    tekst: ['Jestem magistrem fizjoterapii, skończyłam Akademię Wychowania Fizycznego w Krakowie. Mam prawo wykonywania zawodu nr 10505. Jestem też terapeutką manualną według standardów IFOMPT.'],
    lista: szkolenia.map((s) => `${s.temat}, ${s.data}`),
  },
  wstawka: { tytul: 'Jak pracuję', tekst: `${techniki.join(', ').replace(/, ([A-ZĆŁŚ])/g, (_, l) => `, ${l.toLowerCase()}`)}.` },
  kontakt: { adres: firma.adres.join('<br>'), uwaga: firma.uwaga, linki: [['Pokaż na mapie', firma.mapa], ['ZnanyLekarz', znanyLekarz]] },
  stopka: firma.stopka,
})
