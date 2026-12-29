import { firma, uslugi as u } from '../../src/firmy/remart.js'
import { lazienka, domPrzekroj } from '../../src/firmy/remart-rysunki.js'
import { ogolna } from '../../src/ogolna.js'

const poz = ([nazwa, opis]) => ({ nazwa, opis, ceny: [] })
const kadr = (okno, t) => `<svg viewBox="${okno}" preserveAspectRatio="xMidYMid slice">${t}</svg>`
const dom = domPrzekroj().replace(/<(rect|path) class="mrok"[^>]*>/g, '')
ogolna({
  salon: firma.strona,
  nazwa: 'Rem-Art, Tarnów',
  tytul: 'Remonty i wykończenia wnętrz',
  opis: 'Robimy łazienki, ścianki i sufity, ocieplamy poddasza i malujemy natryskowo.',
  cta: firma.cta,
  zdjecie: { alt: 'Rysunek łazienki z zielonymi płytkami', svg: kadr('700 40 800 800', lazienka()) },
  fakty: [['Telefon', firma.telefon], ['Adres', 'Promienna 24/40, Tarnów'], ['Gdzie pracujemy', 'Tarnów i Małopolska'], ['Ocena w Google', '4,8 z 5, 25 opinii']],
  karty: [
    { grupa: 'lazienki', svg: kadr('760 80 560 448', lazienka({ wzor: 'jodelka', kolor: 'granat' })), opis: 'Instalacje, ścianki i płytki.' },
    { grupa: 'zabudowa', svg: kadr('330 80 520 416', dom), opis: 'Płyty g-k i ocieplone poddasza.' },
    { grupa: 'malowanie', svg: kadr('300 722 260 208', dom), opis: 'Równa warstwa farby z pistoletu.' },
  ],
  cennik: [
    { id: 'lazienki', nazwa: 'Łazienki', uslugi: [u.lazienki].map(poz) },
    { id: 'zabudowa', nazwa: 'Zabudowa i poddasza', uslugi: [u.zabudowa, u.poddasza].map(poz) },
    { id: 'malowanie', nazwa: 'Malowanie', uslugi: [u.natrysk].map(poz) },
    { id: 'nowe', nazwa: 'Nowe domy i mieszkania', uslugi: [u.nowe, u.projektanci].map(poz) },
  ],
  wstawka: { tytul: 'Masz projekt od architekta?', tekst: 'Zrealizujemy go. Na co dzień współpracujemy z projektantami wnętrz.', link: [firma.telefon, firma.cta.href] },
  kontakt: { adres: firma.adres.join('<br>'), godziny: firma.godziny, uwaga: firma.uwaga, linki: [['Pokaż na mapie', firma.mapa], ...firma.profile] },
  stopka: firma.stopka,
})
