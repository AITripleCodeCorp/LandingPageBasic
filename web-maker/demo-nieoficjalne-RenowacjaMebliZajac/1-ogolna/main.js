import { firma } from '../../src/firmy/zajac.js'
import { komoda, male, rozeta, piramida, DREWNO } from '../../src/firmy/zajac-meble.js'
import { ogolna } from '../../src/ogolna.js'

const STYL = `<style>${DREWNO}.podporka,.brak-forniru,.brak-forniru-sloje,.ubytek,.owady,.matowe{display:none}</style>`
const rysunek = (okno, srodek) => `<svg viewBox="${okno}" preserveAspectRatio="xMidYMid slice">${srodek}</svg>`

ogolna({
  salon: firma.strona,
  nazwa: firma.nazwa,
  tytul: 'Renowacja mebli zabytkowych w Tarnowie',
  opis: 'Pracuję we własnej pracowni, głównie tradycyjnymi technikami stolarskimi. Dzięki nim mebel zachowuje oryginalny charakter.',
  cta: firma.cta,
  zdjecie: { alt: 'Rysunek odnowionej komody z fornirem i rzeźbioną rozetą', svg: rysunek('-10 -80 740 740', `${STYL}<path d="M-10 540h740v120H-10z" fill="#dccfb9"/>${komoda()}`) },
  fakty: [['Telefon', firma.telefon], ['E-mail', firma.profile[0][0]], ['Pracownia', 'Tarnów'], ['Wykształcenie', 'Studium Renowacji Mebli Zabytkowych']],
  karty: [
    { grupa: 'naprawa', svg: rysunek('-100 -70 200 140', `<g fill="#8a4a23">${rozeta(0, 0, 52)}</g>`), opis: 'Uzupełniam ubytki, kładę fornir i dorabiam to, czego brakuje.' },
    { grupa: 'wykonczenie', svg: rysunek('0 0 200 140', `<path fill="#a35a2a" d="M25 22h150v96H25z"/><g class="rysunek-sloi" fill="none"><svg x="25" y="22" width="150" height="96" viewBox="0 0 150 96">${piramida(75, 96, 170, 90, 12, 3)}</svg></g><path d="M60 22h34L52 118H25v-16zM112 22h12L82 118H70z" fill="#fff" opacity=".28"/>`), opis: 'Wykańczam meble politurą albo woskiem.' },
    { grupa: 'male', svg: rysunek('0 20 200 190', male.szkatulka), opis: 'Szkatułki, szafki i ramy luster w historycznych stylach.' },
  ],
  cennikOpis: 'Każdy mebel jest inny, więc o cenę zapytaj przez telefon albo mailem.',
  cennik: [
    { id: 'naprawa', nazwa: 'Naprawa', uslugi: [
      { nazwa: 'Zwalczanie owadów żerujących w drewnie', ceny: [] }, { nazwa: 'Uzupełnianie ubytków', opis: 'W drewnie i okleinach', ceny: [] },
      { nazwa: 'Fornirowanie', ceny: [] }, { nazwa: 'Dorabianie brakujących elementów', opis: 'Także rzeźbionych', ceny: [] }] },
    { id: 'wykonczenie', nazwa: 'Wykończenie', uslugi: [{ nazwa: 'Politurowanie', ceny: [] }, { nazwa: 'Woskowanie', ceny: [] }] },
    { id: 'male', nazwa: 'Małe meble na zamówienie', uslugi: [{ nazwa: 'Ramy luster', ceny: [] }, { nazwa: 'Szafki', ceny: [] }, { nazwa: 'Szkatułki', ceny: [] }] },
  ],
  onas: {
    menu: 'O mnie',
    tytul: 'Nazywam się Marcin Zając',
    tekst: ['Ukończyłem Państwowe Studium Renowacji Mebli Zabytkowych. Mam własną pracownię, w której odnawiam meble i sam robię szkatułki.'],
    lista: ['Tradycyjne techniki stolarskie', 'Politura, wosk i fornir', 'Elementy rzeźbione'],
  },
  wstawka: { tytul: 'Zobacz moje prace', tekst: 'Zdjęcia odnowionych mebli wrzucam na Facebooka.', link: ['Otwórz Facebooka', firma.profile[1][1]] },
  kontakt: { adres: 'Marcin Zając<br>Tarnów', uwaga: firma.uwaga, linki: [[firma.telefon, firma.cta.href], ...firma.profile] },
  stopka: firma.stopka,
})
