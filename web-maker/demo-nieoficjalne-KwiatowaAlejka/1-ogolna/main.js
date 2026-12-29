import { firma, uslugi } from '../../src/firmy/alejka.js'
import { bukiet, wieniec, kosz, wiadro, roza, piwonia, gerbera, rumianek, tulipan } from '../../src/firmy/alejka-kwiaty.js'
import { ogolna } from '../../src/ogolna.js'

const poz = (nazwa) => ({ nazwa, ceny: [] })
const karta = (t) => `<svg viewBox="-330 -300 660 660" preserveAspectRatio="xMidYMid slice">${t}</svg>`

ogolna({
  salon: firma.strona,
  nazwa: firma.nazwa,
  tytul: 'Kwiaciarnia przy Środkowej w Tarnowie',
  opis: 'Układamy kwiaty na ślub, na każdą okazję i na pożegnanie. Zajmujemy się nimi od trzech pokoleń.',
  cta: firma.cta,
  zdjecie: { alt: 'Rysunek bukietu i wiader z kwiatami', svg: `<svg viewBox="-400 -430 800 800" preserveAspectRatio="xMidYMid slice"><path d="M-900 220H900v500H-900z" fill="#f6cbc9"/><g transform="translate(-235 300) scale(.94)">${wiadro(tulipan('#f2b01e'))}</g><g transform="translate(245 300) scale(.94)">${wiadro(gerbera('#ef5a7a'), '#b8c4c6', 3)}</g><g transform="translate(0 -40) scale(1.18)">${bukiet({ kwiaty: [piwonia('#ee7d98'), roza('#fff4ec'), roza('#f6a9a0'), rumianek()], papier: '#ffffff', wstazka: '#2a3f94' })}</g></svg>` },
  fakty: [['Telefon', firma.telefon], ['Adres', 'Środkowa&nbsp;4, Tarnów'], ['Otwarte', 'Od 9:00, wtorek i środa do 16:00, w inne dni do 17:00'], ['W Tarnowie', 'Od 1974 roku']],
  karty: [
    { grupa: 'slub', svg: karta(bukiet({ kwiaty: [roza('#fffaf4'), piwonia('#f8c9cf'), roza('#fbe3da')], papier: '#ffffff', wstazka: '#e39aa8' })), opis: 'Od bukietu po wystrój kościoła i sali.' },
    { grupa: 'okazje', svg: karta(`<g transform="translate(0 20)">${kosz({ kwiaty: [gerbera('#ff7a3c'), rumianek(), roza('#ffc53d'), gerbera('#ef5a7a')] })}</g>`), opis: 'Imieniny, urodziny, rocznice i przeprosiny.' },
    { grupa: 'pozegnanie', svg: karta(`<g transform="translate(0 -50)">${wieniec({ kwiaty: [roza('#ffffff'), rumianek(), piwonia('#f3eee0')] })}</g>`), opis: 'Wieńce, wiązanki i wystrój kaplicy.' },
  ],
  cennikOpis: 'O cenę zapytaj przez telefon, zależy od kwiatów i wielkości kompozycji.',
  cennik: [
    { id: 'slub', nazwa: 'Na ślub', uslugi: ['Bukiety ślubne', 'Wystrój kościołów i sal weselnych', 'Dekoracja samochodu', 'Kosze i bukiety dla rodziców', 'Konsultacje ślubne'].map(poz) },
    { id: 'okazje', nazwa: 'Na każdą okazję', uslugi: ['Bukiety', 'Kosze kwiatowe', 'Kwiaty doniczkowe', 'Pamiątki'].map(poz) },
    { id: 'pozegnanie', nazwa: 'Na pożegnanie', uslugi: ['Wieńce i wiązanki', 'Dekoracja trumny i urny', 'Wystrój kaplicy', 'Kompozycje nagrobne z kwiatów żywych i sztucznych'].map(poz) },
    { id: 'dostawa', nazwa: 'Dostawa i odbiór', uslugi: ['Dostawa kwiatów', 'Rezerwacja', 'Odbiór w sklepie'].map(poz) },
  ],
  onas: {
    menu: 'O nas',
    tytul: 'Trzy pokolenia przy kwiatach',
    tekst: ['Jesteśmy rodziną Romańskich. Na tarnowskim rynku kwiaciarskim znają nas od 1974 roku.', 'Ta sama rodzina ułoży bukiet ślubny, kosz na rocznicę i wieniec pogrzebowy.'],
    lista: [],
  },
  wstawka: { tytul: 'Planujecie ślub?', tekst: 'Umówcie się na konsultację. Porozmawiamy o bukiecie, kościele, sali i samochodzie.', link: [firma.telefon, firma.cta.href] },
  kontakt: { adres: 'Środkowa 4, 33-100 Tarnów', godziny: firma.godziny, uwaga: firma.uwaga, linki: [[firma.telefon, firma.cta.href], ['Pokaż na mapie', firma.mapa], ...firma.profile] },
  stopka: firma.stopka,
})
