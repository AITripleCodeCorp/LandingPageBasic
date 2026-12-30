import { firma, uslugi as u, maszyny } from '../../src/firmy/gardens.js'
import { ogolna } from '../../src/ogolna.js'

const poz = ([nazwa, opis]) => ({ nazwa, opis, ceny: [] })
const foto = (n) => `gardens/foto/${n}.webp`
ogolna({
  salon: firma.strona,
  nazwa: 'Gardens, ogrody',
  tytul: 'Zakładamy ogrody, także te małe',
  opis: 'Trawniki, rabaty, tarasy i nawadnianie. Kosztorys robimy bezpłatnie.',
  cta: firma.cta,
  zdjecie: { img: foto('taras-1'), alt: 'Ogród przy domu: trawnik z rolki, taras, alejka i rabaty z lampami' },
  fakty: [['Telefon', firma.telefon], ['Doświadczenie', 'Ponad 15 lat'], ['Godziny', 'Pon.–sob. 7:00–19:00'], ['Ocena w Google', '5,0 z 5, 15 opinii']],
  karty: [
    { grupa: 'zielen', img: foto('wisnicz-1'), alt: 'Rozkładanie trawnika z rolki w Nowym Wiśniczu', opis: 'Trawniki, rabaty i pielęgnacja.' },
    { grupa: 'woda', img: foto('nawadnianie-2'), alt: 'Zraszacz podlewa trawnik', opis: 'Podlewanie, odwodnienie i światło.' },
    { grupa: 'twarde', img: foto('schody-4'), alt: 'Kamienny murek oporowy ze schodami', opis: 'Tarasy, podjazdy, skarpy i ogrodzenia.' },
  ],
  cennikOpis: 'Kosztorys jest darmowy. Możesz go zmieniać, aż będzie pasował do Twojego budżetu.',
  cennik: [
    { id: 'zielen', nazwa: 'Zieleń', uslugi: [u.projekt, u.rolka, u.siew, u.rabaty, u.pielegnacja].map(poz) },
    { id: 'woda', nazwa: 'Instalacje', uslugi: [u.nawadnianie, u.odwodnienie, u.oswietlenie].map(poz) },
    { id: 'twarde', nazwa: 'Tarasy i teren', uslugi: [u.tarasy, u.podjazd, u.skarpy, u.ogrodzenia, u.krety, u.fundamenty].map(poz) },
  ],
  onas: { img: foto('maszyny-8'), alt: 'Minikoparka przy pracy w ogrodzie', menu: 'O nas', tytul: 'Mamy swoje maszyny', tekst: ['Dzięki nim sami przygotowujemy teren, przewozimy materiały i wyrównujemy ziemię.', 'Na nowe ogrody dajemy gwarancję. Większość zakładamy w powiatach dąbrowskim i tarnowskim.'], lista: maszyny },
  wstawka: { tytul: 'Myślisz, że to za mała praca?', tekst: 'Nie wybieramy zleceń. Przyjedziemy także do najmniejszych.', link: [firma.telefon, firma.cta.href] },
  kontakt: { adres: firma.adres.join('<br>'), godziny: firma.godziny, uwaga: firma.uwaga, linki: firma.profile },
  stopka: firma.stopka,
})
