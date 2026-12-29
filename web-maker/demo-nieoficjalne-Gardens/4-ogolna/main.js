import { firma, uslugi as u, maszyny } from '../../src/firmy/gardens.js'
import { przekroj } from '../../src/firmy/gardens-przekroj.js'
import { ogolna } from '../../src/ogolna.js'

const poz = ([nazwa, opis]) => ({ nazwa, opis, ceny: [] })
const kadr = (okno) => `<svg viewBox="${okno}" preserveAspectRatio="xMidYMid slice">${przekroj()}</svg>`
ogolna({
  salon: firma.strona,
  nazwa: 'Gardens, ogrody',
  tytul: 'Zakładamy ogrody, także te małe',
  opis: 'Trawniki, rabaty, tarasy i nawadnianie. Kosztorys robimy bezpłatnie.',
  cta: firma.cta,
  zdjecie: { alt: 'Rysunek ogrodu w przekroju, z trawnikiem, zraszaczami i skarpą', svg: kadr('680 90 800 800') },
  fakty: [['Telefon', firma.telefon], ['Doświadczenie', 'Ponad 15 lat'], ['Godziny', 'Pon.–sob. 7:00–19:00'], ['Ocena w Google', '5,0 z 5, 15 opinii']],
  karty: [
    { grupa: 'zielen', svg: kadr('1190 110 400 320'), opis: 'Trawniki, rabaty i pielęgnacja.' },
    { grupa: 'woda', svg: kadr('640 250 420 336'), opis: 'Podlewanie, odwodnienie i światło.' },
    { grupa: 'twarde', svg: kadr('200 240 420 336'), opis: 'Tarasy, podjazdy, skarpy i ogrodzenia.' },
  ],
  cennikOpis: 'Kosztorys jest darmowy. Możesz go zmieniać, aż będzie pasował do Twojego budżetu.',
  cennik: [
    { id: 'zielen', nazwa: 'Zieleń', uslugi: [u.projekt, u.rolka, u.siew, u.rabaty, u.pielegnacja].map(poz) },
    { id: 'woda', nazwa: 'Instalacje', uslugi: [u.nawadnianie, u.odwodnienie, u.oswietlenie].map(poz) },
    { id: 'twarde', nazwa: 'Tarasy i teren', uslugi: [u.tarasy, u.podjazd, u.skarpy, u.ogrodzenia, u.krety, u.fundamenty].map(poz) },
  ],
  onas: { menu: 'O nas', tytul: 'Mamy swoje maszyny', tekst: ['Dzięki nim sami przygotowujemy teren, przewozimy materiały i wyrównujemy ziemię.', 'Na nowe ogrody dajemy gwarancję. Większość zakładamy w powiatach dąbrowskim i tarnowskim.'], lista: maszyny },
  wstawka: { tytul: 'Myślisz, że to za mała praca?', tekst: 'Nie wybieramy zleceń. Przyjedziemy także do najmniejszych.', link: [firma.telefon, firma.cta.href] },
  kontakt: { adres: firma.adres.join('<br>'), godziny: firma.godziny, uwaga: firma.uwaga, linki: firma.profile },
  stopka: firma.stopka,
})
