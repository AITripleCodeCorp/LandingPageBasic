import { firma, uslugi as u } from '../../src/firmy/mk.js'
import { ROSLINY, ogrodMK } from '../../src/firmy/mk-rysunki.js'
import { ogolna } from '../../src/ogolna.js'

const poz = ([nazwa, opis]) => ({ nazwa, opis, ceny: [] })
const karta = (r, tlo, okno = '-120 0 640 512') => `<svg viewBox="${okno}" preserveAspectRatio="xMidYMid slice"><rect x="-400" y="-200" width="1200" height="1200" fill="${tlo}"/>${ROSLINY[r]()}</svg>`
ogolna({
  salon: firma.strona,
  nazwa: 'M.K Ogrody, Tarnów',
  tytul: 'Zadbamy o Twój ogród',
  opis: 'Zakładamy ogrody, kosimy, przycinamy i sadzimy. Po pracy zostawiamy porządek.',
  cta: firma.cta,
  zdjecie: { alt: 'Rysunek domu z trawnikiem skoszonym w pasy, jabłonią i hortensjami', svg: `<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">${ogrodMK()}</svg>` },
  fakty: [['Telefon', firma.telefon], ['Adres', 'Chłopska 26, Tarnów'], ['Otwarte', '7 dni w tygodniu'], ['Ocena w Google', '5,0 z 5, 68 opinii']],
  karty: [
    { grupa: 'trawnik', svg: karta('trawa', '#dcebc3'), opis: 'Raz albo regularnie.' },
    { grupa: 'drzewa', svg: karta('jablon', '#cfe6ee'), opis: 'Tniemy drzewa i krzewy.' },
    { grupa: 'ogrody', svg: karta('hortensja', '#cddfc9'), opis: 'Rośliny dobrane do miejsca.' },
  ],
  cennik: [
    { id: 'ogrody', nazwa: 'Nowe rośliny', uslugi: [u.zakladanie, u.sadzenie].map(poz) },
    { id: 'trawnik', nazwa: 'Koszenie', uslugi: [u.koszenie].map(poz) },
    { id: 'drzewa', nazwa: 'Przycinanie', uslugi: [u.drzewa].map(poz) },
    { id: 'porzadek', nazwa: 'Na koniec', uslugi: [u.porzadek].map(poz) },
  ],
  kontakt: { adres: firma.adres.join('<br>'), godziny: firma.godziny, linki: [['Pokaż na mapie', firma.mapa]] },
  stopka: firma.stopka,
})
