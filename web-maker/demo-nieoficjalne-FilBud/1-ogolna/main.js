import { firma, uslugi as u } from '../../src/firmy/filbud.js'
import * as P from '../../src/firmy/filbud-pokoj.js'
import { ogolna } from '../../src/ogolna.js'

const poz = ([nazwa, opis]) => ({ nazwa, opis, ceny: [] })
const kadr = (okno, t) => `<svg viewBox="${okno}" preserveAspectRatio="xMidYMid slice">${t}</svg>`
const pokoj = P.sciany('#8fb5bd') + P.sufit('#f4f4f2') + P.podwieszany(true) + P.deski('#c08a57') + P.okno() + P.meble()
ogolna({
  salon: firma.strona,
  nazwa: 'FilBud',
  tytul: 'Wykończymy Twoje wnętrze',
  opis: 'Malujemy, kładziemy panele, robimy sufity i łazienki. W Tarnowie i okolicy.',
  cta: firma.cta,
  zdjecie: { alt: 'Rysunek wykończonego salonu z pomarańczową sofą', svg: kadr('440 192 720 720', pokoj) },
  fakty: [['Telefon', firma.telefon], ['Adres', 'Koszyce Małe koło Tarnowa'], ['Gdzie pracujemy', 'Tarnów i okolice'], ['Ocena w Google', '4,7 z 5, 26 opinii']],
  karty: [
    { grupa: 'sciany', svg: kadr('560 200 480 384', P.sciany('#e9e4da') + P.tapeta('#2f6f6a') + P.meble()), opis: 'Gładzie, farba i tapety.' },
    { grupa: 'podlogi', svg: kadr('590 612 420 336', P.deski('#c08a57')), opis: 'Panele i równe wylewki.' },
    { grupa: 'lazienki', svg: kadr('570 352 146 117', P.domSkala()), opis: 'Od baterii po cały remont.' },
  ],
  cennik: [
    { id: 'sciany', nazwa: 'Ściany', uslugi: [u.malowanie, u.gladzie, u.tapety].map(poz) },
    { id: 'zabudowa', nazwa: 'Zabudowa i sufity', uslugi: [u.zabudowa, u.sufity].map(poz) },
    { id: 'podlogi', nazwa: 'Podłogi', uslugi: [u.panele, u.wylewki].map(poz) },
    { id: 'lazienki', nazwa: 'Łazienki i instalacje', uslugi: [u.lazienki, u.instalacje].map(poz) },
  ],
  kontakt: { adres: firma.adres.join('<br>'), uwaga: firma.uwaga, linki: [['Pokaż na mapie', firma.mapa], ...firma.profile] },
  stopka: firma.stopka,
})
