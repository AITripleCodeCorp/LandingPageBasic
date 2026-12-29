import { firma, uslugi, pozostale, zycie } from '../../src/firmy/gancarek.js'
import { skrzypce, czesci } from '../../src/firmy/gancarek-skrzypce.js'
import { ogolna } from '../../src/ogolna.js'

const c = czesci('k')
const karta = (okno, t) => `<svg viewBox="${okno}" preserveAspectRatio="xMidYMid slice">${t}</svg>`
const poz = (nazwa, opis) => ({ nazwa, opis, ceny: [] })

ogolna({
  salon: firma.strona,
  nazwa: 'Justyna Gancarek, lutniczka',
  tytul: 'Pracownia lutnicza w Gromniku',
  opis: 'Buduję skrzypce i altówki, konserwuję instrumenty strunowe i naprawiam smyczki. Pracuję ręcznie, według klasycznych modeli.',
  cta: firma.cta,
  zdjecie: { alt: 'Rysunek skrzypiec i smyczka', svg: `<svg viewBox="-330 -260 660 660" preserveAspectRatio="xMidYMid slice"><path d="M-900 262H900v400H-900z" fill="#d6d8b8"/><g transform="translate(40 60) rotate(16) scale(.98)">${skrzypce('h')}</g><g transform="translate(-170 90) rotate(-14) scale(.8)">${c.smyczek}</g></svg>` },
  fakty: [['Telefon', firma.telefon], ['Pracownia', 'Gromnik'], ['Dyplom', 'Magister sztuki lutniczej, 1997'], ['Drobne konsultacje', 'Bezpłatnie']],
  karty: [
    { grupa: 'budowa', svg: karta('-150 60 300 240', c.spod + c.wierzch.replace(/<path d="[^"]*" transform="translate\(3 5\)[^>]*>/, '')), opis: 'Skrzypce i altówki według modeli Stradivariego i Guarneriego del Gesù.' },
    { grupa: 'konserwacja', svg: karta('-75 140 150 120', c.wierzch.replaceAll('k-wierzch', 'k2') + c.podstawek + c.struny), opis: 'Czyszczenie, lakier, pęknięcia, dusza, podstawek i struny.' },
    { grupa: 'smyczki', svg: karta('-60 225 120 96', `<g transform="rotate(38 0 272)">${c.smyczek}</g>`), opis: 'Nowe włosie, naprawa pręta i żabki.' },
  ],
  cennikOpis: 'O cenę zapytaj przez telefon, zależy od instrumentu i zakresu pracy.',
  cennik: [
    { id: 'budowa', nazwa: 'Budowa', uslugi: [poz('Skrzypce'), poz('Altówki')] },
    { id: 'konserwacja', nazwa: 'Konserwacja i korekta', uslugi: [poz(...uslugi.konserwacja), poz(...uslugi.brzmienie)] },
    { id: 'smyczki', nazwa: 'Smyczki', uslugi: [poz('Wymiana włosia'), poz('Naprawa pręta i żabki'), poz('Wymiana śrubek')] },
    { id: 'inne', nazwa: 'Dla uczniów i rodziców', uslugi: pozostale.map(([a, b]) => poz(a, b)) },
  ],
  onas: {
    menu: 'O mnie',
    tytul: 'Nazywam się Justyna Gancarek',
    tekst: ['Jestem córką i uczennicą Andrzeja Łapy, lutnika i profesora Akademii Muzycznej w Poznaniu. Drewno sezonuję sama od 8 do 10 lat, a potem przez około trzy miesiące buduję z niego skrzypce.'],
    lista: zycie.map(([r, t]) => `${r}: ${t}`),
  },
  wstawka: { tytul: 'Nie wiesz, czy naprawa się opłaca?', tekst: 'Zadzwoń albo pokaż mi instrument. Drobne konsultacje są bezpłatne.', link: [firma.telefon, firma.cta.href] },
  kontakt: { adres: 'Gromnik', uwaga: firma.uwaga, linki: [[firma.telefon, firma.cta.href], ...firma.profile] },
  stopka: firma.stopka,
})
