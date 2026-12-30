import { firma, grupy, pakiety, masaze, opinie, pierwsza, uslugi } from '../../src/bialecki.js'
import { ogolna } from '../../src/ogolna.js'

const booksy = 'https://booksy.com/pl-pl/343534_masaz-u-bialeckiego_masaz_10272_tarnow'

ogolna({
  salon: '/demo-nieoficjalne-MasazUBialeckiego',
  nazwa: 'Masaż u Bialeckiego',
  tytul: 'Masaż w Tarnowie, codziennie od 8 do 21',
  opis: 'Plecy, nogi, twarz albo całe ciało. Masuję w gabinecie przy ulicy Targowej.',
  cta: { tekst: 'Umów wizytę na Booksy', krotko: 'Umów na Booksy', href: booksy },
  zdjecie: { img: 'bialecki/gabinet-kwadrat.webp', alt: 'Łóżko do masażu i ręczniki w moim gabinecie przy Targowej' },
  fakty: [['Adres', 'Targowa 9/3, Tarnów'], ['Godziny', 'Codziennie 8:00–21:00'], ['Ocena na Booksy', '5,0 z 59 opinii'], ['Pierwsza wizyta', '20% taniej']],
  karty: [
    { grupa: 'plecy', img: 'bialecki/kark.webp', alt: 'Dłonie masażysty rozluźniające kark', opis: 'Masaż klasyczny, z gorącymi kamieniami, bańkami lub elementami tajskiego.' },
    { grupa: 'twarz', img: 'bialecki/recznik.webp', alt: 'Zwinięty biały ręcznik na drewnianej desce', opis: 'Kobido albo dłuższe SPA dla twarzy.' },
    { grupa: 'cialo', img: 'bialecki/kamienie.webp', alt: 'Gorące kamienie na plecach', opis: 'Relaksacyjny albo z elementami masażu tajskiego.' },
  ],
  cennik: [
    ...grupy.map((g) => ({ ...g, uslugi: g.uslugi.map((u) => ({ ...u, ceny: [[u.czas, u.cena]] })) })),
    { id: 'pakiety', nazwa: 'Pakiety, 10% taniej', uslugi: pakiety.map((p) => ({ nazwa: `${masaze(p.ile)} ${p.co}`, ceny: [[p.czas, p.cena]] })) },
  ],
  onas: {
    img: 'bialecki/denis.webp', alt: 'To ja, Denis Bialecki, w białej koszulce',
    menu: 'O mnie', tytul: 'Nazywam się Denis Bialecki',
    tekst: ['Pracuję jako masażysta od 5 lat, a z wykształcenia jestem lekarzem medycyny ogólnej. Między wizytami robię przerwy, więc klienci się nie mijają.'],
    lista: ['Jednorazowe materiały przy każdej wizycie', 'Łóżko i sprzęt marki Habys', 'Parking na miejscu'],
  },
  wstawka: { tytul: 'Pierwsza wizyta 20% taniej', tekst: `Klasyczny masaż pleców kosztuje wtedy ${pierwsza(uslugi[0].cena)} zł zamiast ${uslugi[0].cena} zł.`, link: ['Wybierz termin na Booksy', booksy] },
  opinie: { srednia: '5,0', ile: 59, lista: opinie, href: booksy },
  kontakt: {
    adres: 'Targowa 9/3<br>33-100 Tarnów',
    godziny: [['Poniedziałek–piątek', '8:00–21:00'], ['Sobota', '8:00–21:00'], ['Niedziela', '8:00–21:00']],
    linki: [['Pokaż na mapie', 'https://www.google.com/maps/search/?api=1&query=Targowa%209%2F3%2C%2033-100%20Tarn%C3%B3w'], ['Facebook', 'https://www.facebook.com/share/17UJBha9uZ/']],
  },
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona gabinetu. Ceny i opinie z Booksy, stan na 29.12.2026. Zdjęcia gabinetu pochodzą z profilu na Booksy. Zdjęcia dłoni na karku, ręcznika i kamieni są poglądowe, nie pokazują gabinetu ani klientów.',
  autorzy: firma.autorzy.slice(1),
})
