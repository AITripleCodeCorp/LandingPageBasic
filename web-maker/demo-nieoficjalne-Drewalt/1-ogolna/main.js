import { firma } from '../../src/firmy/drewalt.js'
import { ogolna } from '../../src/ogolna.js'

const poz = (nazwa, opis) => ({ nazwa, opis, ceny: [] })
const obraz = (n, alt) => ({ img: `drewalt/${n}.webp`, alt })

ogolna({
  salon: firma.strona,
  nazwa: 'Drewalt, stolarze z Tarnowa',
  tytul: 'Wiaty, altany i tarasy z drewna',
  opis: 'Robimy z drewna to, co stoi na zewnątrz. Każdą konstrukcję ustalamy z Tobą i wykonujemy na indywidualne życzenie.',
  cta: firma.cta,
  zdjecie: obraz('bialy-dom-kwadrat', 'Drewniane zadaszenie tarasu z lamelami przy białym domu, nasza realizacja'),
  fakty: [['Telefon', firma.telefon], ['E-mail', firma.email], ['Działamy w', 'Tarnowie'], ['Na Facebooku', '100% poleca, 5 opinii']],
  karty: [
    { grupa: 'dach', ...obraz('altana', 'Altana z ciemnym dachem w ogrodzie'), opis: 'Altany, wiaty i zadaszenia.' },
    { grupa: 'taras', ...obraz('taras', 'Drewniany taras ze schodami do ogrodu'), opis: 'Tarasy i meble ogrodowe.' },
    { grupa: 'inne', ...obraz('donice', 'Drewniane donice na trawie'), opis: 'Coś innego z drewna, czego potrzebujesz.' },
  ],
  cennikOpis: 'O cenę zapytaj przez telefon, zależy od konstrukcji.',
  cennik: [
    { id: 'dach', nazwa: 'Pod dachem', uslugi: [poz('Wiaty'), poz('Altany'), poz('Zadaszenia')] },
    { id: 'taras', nazwa: 'Taras i ogród', uslugi: [poz('Tarasy'), poz('Meble ogrodowe')] },
    { id: 'inne', nazwa: 'Na życzenie', uslugi: [poz('Inne produkty z drewna', 'Opowiedz, czego potrzebujesz.')] },
  ],
  onas: { menu: 'O nas', tytul: 'Młody i doświadczony zespół', tekst: ['Zajmujemy się usługami stolarskimi w Tarnowie. Pracujemy na indywidualne życzenie klienta, więc zaczynamy od rozmowy.'], lista: [] },
  wstawka: { tytul: 'Masz pomysł na ogród?', tekst: 'Zadzwoń i opowiedz, co ma stanąć i gdzie.', link: [firma.telefon, firma.cta.href] },
  kontakt: { adres: 'Tarnów', uwaga: 'Realizacje pokazujemy na Facebooku.', linki: [[firma.telefon, firma.cta.href], ...firma.profile] },
  stopka: firma.stopka,
})
