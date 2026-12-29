import { firma, uslugi as u, fronty, marki } from '../../src/firmy/awin.js'
import { kuchnia } from '../../src/firmy/awin-kuchnia.js'
import { ogolna } from '../../src/ogolna.js'

const poz = ([nazwa, opis]) => ({ nazwa, opis, ceny: [] })
const kadr = (okno, o) => `<svg viewBox="${okno}" preserveAspectRatio="xMidYMid slice">${kuchnia(o)}</svg>`
ogolna({
  salon: firma.strona,
  nazwa: 'Awin, meble kuchenne',
  tytul: 'Kuchnie na wymiar w Tarnowie',
  opis: 'Mierzymy, projektujemy, przywozimy i montujemy. Dobierzesz u nas też sprzęt AGD.',
  cta: firma.cta,
  zdjecie: { alt: 'Rysunek kuchni z niebieskimi frontami i drewnianym blatem', svg: kadr('330 70 760 760') },
  fakty: [['Telefon', firma.telefon], ['Sklep', 'Starodąbrowska 39, Tarnów'], ['Na rynku', 'Od 2004 roku'], ['Ocena w Google', '4,8 z 5, 11 opinii']],
  karty: [
    { grupa: 'kuchnie', svg: kadr('330 380 540 432', { rodzaj: 'drewniane', blat: 'granit', sciana: '#dfe8dd' }), opis: 'Nasze meble na wymiar i kuchnie Nobilia.' },
    { grupa: 'agd', svg: kadr('485 470 370 296', { rodzaj: 'foliowane', blat: 'laminat' }), opis: 'Sprzęt do zabudowy i wolnostojący.' },
    { grupa: 'wnetrza', svg: kadr('130 85 620 496', { rodzaj: 'fornirowane', blat: 'corian', sciana: '#d8e4ea' }), opis: 'Szafy wnękowe, blaty z kamienia i materace.' },
  ],
  cennik: [
    { id: 'kuchnie', nazwa: 'Meble kuchenne', uslugi: [u.awin, u.nobilia].map(poz) },
    { id: 'agd', nazwa: 'Sprzęt AGD', uslugi: [{ nazwa: 'Do zabudowy i wolnostojący', opis: marki.join(', '), ceny: [] }] },
    { id: 'wnetrza', nazwa: 'Do całego domu', uslugi: [u.szafy, u.kamien, u.materace].map(poz) },
    { id: 'fronty', nazwa: 'Fronty do wyboru', uslugi: [{ nazwa: fronty.join(', '), opis: 'Blaty z granitu, corianu i laminatu.', ceny: [] }] },
  ],
  onas: { menu: 'O nas', tytul: 'Od pomiaru po montaż', tekst: ['Działamy od sierpnia 2004 roku. Projektujemy i urządzamy wnętrza mieszkalne i użytkowe.', 'Patrzymy na wygodę, układ kuchni i sprzęt, który chcesz zabudować.'], lista: ['Pomiar', 'Doradztwo i projekt', 'Transport', 'Montaż'] },
  kontakt: { adres: firma.adres.join('<br>'), godziny: firma.godziny, linki: [['Pokaż na mapie', firma.mapa], ...firma.profile] },
  stopka: firma.stopka,
})
