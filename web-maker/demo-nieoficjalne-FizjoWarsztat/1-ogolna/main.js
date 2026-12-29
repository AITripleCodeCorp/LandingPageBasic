import { firma, uslugi, techniki, obszary, szkolenia, znanyLekarz } from '../../src/firmy/tryba.js'
import { ogolna } from '../../src/ogolna.js'

const duza = (t) => t[0].toUpperCase() + t.slice(1)

ogolna({
  salon: firma.strona,
  nazwa: firma.nazwa,
  tytul: 'Fizjoterapia i terapia manualna w Tarnowie',
  opis: 'Gabinet mgr Dominiki Tryby-Doroż przy ulicy Boya-Żeleńskiego. Wizyty dla dorosłych i dzieci, także w domu pacjenta.',
  cta: firma.cta,
  zdjecie: { img: 'tryba/dominika.webp', alt: 'Dominika Tryba-Doroż w granatowej koszulce trzyma model kręgosłupa, za nią ryciny anatomiczne' },
  fakty: [['Adres', 'Boya-Żeleńskiego 4A, Tarnów'], ['Wizyta w gabinecie', '150 zł'], ['Wizyta domowa', '200 zł'], ['ZnanyLekarz', '5/5, 9 opinii']],
  zakres: { tytul: 'Z czym można przyjść', grupy: [{ lista: obszary.flatMap((o) => o.lista).map(duza) }] },
  cennik: [{ id: 'wizyty', uslugi: uslugi.map(([nazwa, zl]) => ({ nazwa, ceny: [[null, zl]] })) }],
  onas: {
    menu: 'O Dominice',
    tytul: 'mgr Dominika Tryba-Doroż',
    tekst: ['Fizjoterapeutka po Akademii Wychowania Fizycznego w Krakowie, prawo wykonywania zawodu nr 10505. Terapeutka manualna według standardów IFOMPT.'],
    lista: szkolenia.map((s) => `${s.temat}, ${s.data}`),
  },
  wstawka: { tytul: 'Czym pracuje', tekst: `${techniki.join(', ').replace(/, ([A-ZĆŁŚ])/g, (_, l) => `, ${l.toLowerCase()}`)}.` },
  kontakt: { adres: firma.adres.join('<br>'), uwaga: firma.uwaga, linki: [['Pokaż na mapie', firma.mapa], ['ZnanyLekarz', znanyLekarz]] },
  stopka: firma.stopka,
})
