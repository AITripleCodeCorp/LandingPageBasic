import { firma, uslugi as u, pakiety } from '../../src/firmy/greentar.js'
import { RYSUNKI } from '../../src/firmy/greentar-rysunki.js'
import { ogolna } from '../../src/ogolna.js'

const poz = ([nazwa, opis]) => ({ nazwa, opis, ceny: [] })
ogolna({
  salon: firma.strona,
  nazwa: firma.nazwa,
  tytul: 'Projektujemy i budujemy ogrody',
  opis: 'Zajmujemy się ogrodem od pierwszego szkicu po koszenie trawnika. Małym i dużym.',
  cta: firma.cta,
  zdjecie: { img: 'greentar/ogrod.webp', alt: 'Model ogrodu ze stawem, pergolą i drzewami' },
  fakty: [['Telefon', firma.telefon], ['E-mail', 'greentar.biuro@gmail.com'], ['Biuro', 'Koszyce Wielkie koło Tarnowa'], ['Ocena w Google', '4,7 z 5, 79 opinii']],
  karty: [
    { grupa: 'projekt', img: 'greentar/projekt.webp', alt: '', opis: 'Koncepcja, rośliny, światło i woda.' },
    { grupa: 'budowa', img: 'greentar/budowa.webp', alt: '', opis: 'Ścieżki, stawy, nawadnianie i trawniki.' },
    { grupa: 'pielegnacja', svg: `<svg viewBox="0 0 640 512" preserveAspectRatio="xMidYMid slice"><rect width="640" height="512" fill="#cfe6f5"/><g transform="translate(90 70) scale(1.08)">${RYSUNKI.wiosna()}</g></svg>`, opis: 'Pięć pakietów na różne pory roku.' },
  ],
  cennik: [
    { id: 'projekt', nazwa: 'Projekt', uslugi: [u.projekt, u.zabytki].map(poz) },
    { id: 'budowa', nazwa: 'Budowa', uslugi: [u.budowa, u.nawadnianie, u.woda, u.bruk, u.wycinka].map(poz) },
    { id: 'pielegnacja', nazwa: 'Abonament ogrodniczy', uslugi: pakiety.map((p) => ({ nazwa: p.nazwa, opis: `${p.lista.slice(0, 3).join(', ')}.`.replace(/, ([A-Z])/g, (_, c) => `, ${c.toLowerCase()}`), ceny: [] })) },
  ],
  onas: { menu: 'O nas', tytul: 'Najpierw pytamy, potem rysujemy', tekst: ['Zaczynamy od spotkania na działce. Sprawdzamy teren, robimy zdjęcia i pytamy, co lubisz.', 'Pracujemy dla osób prywatnych, firm i instytucji. Realizujemy też projekty przygotowane przez innych.'], lista: [] },
  wstawka: { tytul: 'Masz już projekt ogrodu?', tekst: 'Zbudujemy ogród także według projektu innej firmy.', link: [firma.telefon, firma.cta.href] },
  kontakt: { adres: firma.adres.join('<br>'), uwaga: firma.uwaga, linki: [['Pokaż na mapie', firma.mapa], ...firma.profile] },
  stopka: firma.stopka,
})
