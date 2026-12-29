import { firma, uslugi } from '../../src/firmy/zielony.js'
import { ogrod } from '../../src/firmy/zielony-rosliny.js'
import { ogolna } from '../../src/ogolna.js'

const poz = ([nazwa, opis]) => ({ nazwa, opis, ceny: [] })
const kadr = (okno) => `<svg viewBox="${okno}" preserveAspectRatio="xMidYMid slice">${ogrod()}</svg>`
const u = uslugi

ogolna({
  salon: firma.strona,
  nazwa: 'Zielony Serwis, Tarnów',
  tytul: 'Ogród od projektu po wykonanie',
  opis: 'Projektujemy, zakładamy i pielęgnujemy ogrody. Tniemy i formujemy drzewa, a zimą odśnieżamy.',
  cta: firma.cta,
  zdjecie: { alt: 'Rysunek ogrodu z drzewem, ścieżką i oczkiem wodnym', svg: kadr('330 90 910 910') },
  fakty: [['Telefon', firma.telefon], ['Drugi numer', '660 363 869'], ['Gdzie pracujemy', 'Małopolska i Podkarpacie'], ['Wstępny projekt', 'Bezpłatnie, z wyceną']],
  karty: [
    { grupa: 'ogrody', svg: kadr('900 480 640 512'), opis: 'Projekt, trawnik, nawadnianie i woda.' },
    { grupa: 'drzewa', svg: kadr('60 130 640 512'), opis: 'Cięcie, formowanie i wycinka.' },
    { grupa: 'pielegnacja', svg: kadr('20 700 375 300'), opis: 'Opryski, nawożenie i usuwanie chorych części.' },
  ],
  cennikOpis: 'Wstępny projekt i wycenę robimy bezpłatnie.',
  cennik: [
    { id: 'ogrody', nazwa: 'Ogrody', uslugi: [u.projekt, u.zakladanie, u.trawniki, u.woda].map(poz) },
    { id: 'drzewa', nazwa: 'Drzewa i żywopłoty', uslugi: [u.formowanie, u.ciecie, u.wycinka].map(poz) },
    { id: 'pielegnacja', nazwa: 'Ochrona roślin', uslugi: [u.opryski].map(poz) },
    { id: 'zima', nazwa: 'Zimą', uslugi: [u.zima].map(poz) },
  ],
  onas: { menu: 'O nas', tytul: 'Od konsultacji po gotowy ogród', tekst: ['Zaczynamy od konsultacji, potem rysujemy projekt, a na końcu zakładamy ogród.', 'Zajmujemy się kompleksowymi usługami ogrodniczymi w całej Małopolsce i na Podkarpaciu.'], lista: [] },
  wstawka: { tytul: 'Stare drzewo, którego nikt nie ciął?', tekst: 'Takie też tniemy. Zadzwoń i opowiedz, gdzie rośnie.', link: [firma.telefon, firma.cta.href] },
  kontakt: { adres: 'Tarnów, Małopolska i Podkarpacie', uwaga: 'Wstępny projekt i wycenę robimy bezpłatnie.', linki: [[firma.telefon, firma.cta.href], ...firma.profile] },
  stopka: firma.stopka,
})
