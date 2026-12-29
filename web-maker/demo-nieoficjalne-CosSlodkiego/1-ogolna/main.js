import { firma, instagram } from '../../src/firmy/cos.js'
import { tort } from '../../src/firmy/cos-tort.js'
import { ogolna } from '../../src/ogolna.js'

const karta = (t) => `<svg viewBox="-160 40 920 690">${tort({ patera: '#0f6466', ...t })}</svg>`
const koral = ['#ef6f55', '#dd5a42', '#8e2f20']

ogolna({
  salon: firma.strona,
  nazwa: firma.nazwa,
  tytul: 'Torty weselne i artystyczne w Tarnowie',
  opis: 'Robimy torty według autorskich projektów, z naturalnych składników. Dojeżdżamy do 100 km od Tarnowa.',
  cta: firma.cta,
  zdjecie: { alt: 'Rysunek trzypiętrowego tortu z koralowymi kwiatami', svg: `<svg viewBox="-60 90 720 720" preserveAspectRatio="xMidYMid slice"><path d="M-60 640h720v170H-60z" fill="#f8cfbd"/>${tort({ kolory: ['#fffaf3', '#bfe0da', '#fffaf3'], ozdoba: 'kwiaty', roze: koral, patera: '#0f6466' })}</svg>` },
  fakty: [['Telefon', firma.telefon], ['Dojazd', 'Tarnów i do 100 km'], ['Śluby', 'Zapisy na 2027'], ['Przed zamówieniem', 'Degustacja']],
  karty: [
    { grupa: 'weselne', svg: karta({ kolory: ['#fffaf3', '#fffaf3', '#fffaf3'], ozdoba: 'kwiaty', roze: koral }), opis: 'Kilka pięter na wesele, w Tarnowie albo do 100 km dalej.' },
    { grupa: 'autorskie', svg: karta({ kolory: ['#f6b7a4', '#ffe3a3'], ozdoba: 'polewa', polewa: '#0f6466', dol: 520 }), opis: 'Projekt powstaje u nas, od pierwszego szkicu.' },
    { grupa: 'degustacje', svg: karta({ kolory: ['#fff3d6'], ozdoba: 'owoce', dol: 460, h0: 150 }), opis: 'Najpierw próbujesz, potem wybierasz.' },
  ],
  cennikOpis: 'O cenę i wolny termin zapytaj w wiadomości.',
  cennik: [
    { id: 'weselne', nazwa: 'Torty weselne', uslugi: [{ nazwa: 'Terminy na 2027', opis: 'Dostępność sprawdzimy po wiadomości', ceny: [] }, { nazwa: 'Dojazd do 100 km od Tarnowa', ceny: [] }] },
    { id: 'autorskie', nazwa: 'Autorskie projekty', uslugi: [{ nazwa: 'Tort według naszego projektu', opis: 'Z naturalnych składników', ceny: [] }] },
    { id: 'degustacje', nazwa: 'Degustacje', uslugi: [{ nazwa: 'Degustacja tortów', ceny: [] }] },
  ],
  onas: {
    tytul: 'Jesteśmy pracownią tortów artystycznych',
    tekst: ['Projektujemy i pieczemy w Tarnowie. Gotowe torty i zdjęcia od kuchni pokazujemy na Instagramie.'],
    lista: ['Autorskie projekty', 'Naturalne składniki', 'Torty premium'],
  },
  wstawka: { tytul: 'Ślub w 2027?', tekst: 'Napisz, jaki masz dzień i gdzie jest wesele. Odpowiemy, czy termin jest wolny.', link: ['Napisz na Instagramie', instagram] },
  kontakt: { adres: 'Tarnów', uwaga: firma.uwaga, linki: [[firma.telefon, 'tel:+48536342500'], ...firma.profile] },
  stopka: firma.stopka,
})
