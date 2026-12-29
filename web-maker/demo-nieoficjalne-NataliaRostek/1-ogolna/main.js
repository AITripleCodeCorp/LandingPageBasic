import { firma, obszary, metody, znanyLekarz } from '../../src/firmy/rostek.js'
import { ogolna } from '../../src/ogolna.js'

const duza = (t) => t[0].toUpperCase() + t.slice(1)

ogolna({
  salon: firma.strona,
  nazwa: firma.nazwa,
  tytul: 'Fizjoterapia dla dorosłych i dzieci w Tarnowie',
  opis: 'Przyjmuję w gabinecie przy ulicy Czerwonej. Pierwszą wizytę zaczynam od wywiadu i badania.',
  cta: firma.cta,
  zdjecie: { img: 'rostek/natalia.webp', alt: 'To ja, Natalia Rostek, w malinowej bluzie na tle drabinek' },
  fakty: [['Adres', 'Czerwona 7, parter, Tarnów'], ['Telefon', firma.telefon], ['Pierwsza wizyta', '40–50 min'], ['ZnanyLekarz', '5/5, 76 opinii']],
  zakres: { tytul: 'Z czym możesz do mnie przyjść', grupy: [{ lista: [...obszary.flatMap((o) => o.lista), 'wady rozwojowe', 'wcześniactwo'].map(duza) }] },
  cennik: [{ id: 'wizyty', uslugi: [
    { nazwa: 'Konsultacja fizjoterapeutyczna', ceny: [[null, 180]] },
    { nazwa: 'Konsultacja fizjoterapeutyczna dzieci', ceny: [[null, 200]] },
    { nazwa: 'Fizjoterapia w domu pacjenta', opis: 'O cenę zapytaj przez telefon.', ceny: [] },
  ] }],
  onas: {
    menu: 'O mnie',
    tytul: 'Nazywam się Natalia Rostek',
    tekst: ['Jestem magistrem fizjoterapii, skończyłam Uniwersytet Jagielloński Collegium Medicum. Przyjmuję dorosłych i dzieci w każdym wieku, a terapię dobieram indywidualnie.'],
    lista: ['Prawo wykonywania zawodu nr 57298', ...metody.map(duza)],
  },
  wstawka: { tytul: 'Jak długo trwa wizyta', tekst: 'Pierwsza 40–50 minut, bo zaczynam od dokładnego wywiadu i badania. Kolejne 40–60 minut.' },
  kontakt: {
    adres: firma.adres.join('<br>'),
    uwaga: firma.uwaga,
    linki: [['Pokaż na mapie', firma.mapa], ['Instagram', firma.profile[0][1]], ['Facebook', firma.profile[1][1]], ['Opinie na ZnanyLekarz', znanyLekarz]],
  },
  stopka: firma.stopka,
})
