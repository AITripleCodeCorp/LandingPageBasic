import { nieba, dodatkowo, opinie } from '../../src/niebo.js'
import { ogolna } from '../../src/ogolna.js'

const booksy = 'https://booksy.com/pl-pl/292199_masaze-jak-w-7-niebie_spa-i-wellness_10272_tarnow'

ogolna({
  salon: '/demo-nieoficjalne-JakW7Niebie',
  nazwa: 'Masaże Jak w 7 Niebie',
  tytul: 'Masaże w Tarnowie, od karku po stopy',
  opis: 'Masaż klasyczny, Kobido, bańki, gorące kamienie i drenaż. Masuję w gabinecie przy ulicy Zamkowej.',
  cta: { tekst: 'Umów wizytę na Booksy', krotko: 'Umów na Booksy', href: booksy },
  zdjecie: { img: 'niebo/banki.webp', alt: 'Szklane bańki ogniowe ułożone na plecach' },
  fakty: [['Adres', 'ul. Zamkowa, Tarnów'], ['Godziny', 'Pon.–pt. 9:30–18:00, sob. 9:00–12:00'], ['Ocena na Booksy', '5,0 z 35 opinii'], ['Na prezent', 'Voucher od 150 zł']],
  karty: [
    { grupa: 'twarz', img: 'niebo/kobido.webp', alt: 'Dłonie masujące twarz kobiety z zamkniętymi oczami', opis: 'Japoński masaż Kobido, pałeczki Oshin Bian i endosfera.' },
    { grupa: 'cieplo', img: 'niebo/kamienie.webp', alt: 'Mokre czarne kamienie bazaltowe w misie', opis: 'Gorące kamienie i lampa mineralna na podczerwień.' },
    { grupa: 'lekkosc', img: 'niebo/rolki.webp', alt: 'Dwie głowice endosfery z rzędami białych kulek, podświetlone na czerwono i zielono', opis: 'Drenaż limfatyczny nóg i tułowia oraz endosfera ciała.' },
  ],
  cennik: [...nieba, { id: 'dodatkowo', nazwa: 'Dodatkowo', uslugi: [dodatkowo] }],
  onas: {
    img: 'niebo/lampa.webp', alt: 'Lampa mineralna świecąca na czerwono nad plecami',
    menu: 'O mnie', tytul: 'Nazywam się Anna Hebda',
    tekst: ['Pracuję dłońmi, szklanymi bańkami, gorącymi kamieniami, pałeczkami i lampą mineralną. Wybierasz zabieg na całe ciało albo tylko na to miejsce, które tego potrzebuje.'],
    lista: ['Siedem rodzajów zabiegów', 'Wizyty od 15 do 120 minut', 'Vouchery na prezent'],
  },
  wstawka: { tytul: 'Podaruj komuś masaż', tekst: 'Voucher na 60 minut kosztuje 150 zł, a na 90 minut 200 zł.', link: ['Kup voucher na Booksy', booksy] },
  opinie: { srednia: '5,0', ile: 35, lista: opinie, href: booksy },
  kontakt: {
    adres: 'ul. Zamkowa<br>33-100 Tarnów',
    godziny: [['Poniedziałek–piątek', '9:30–18:00'], ['Sobota', '9:00–12:00'], ['Niedziela', 'nieczynne']],
    uwaga: 'W niektóre dni godziny się zmieniają, aktualne są na Booksy.',
    linki: [['Pokaż na mapie', 'https://www.google.com/maps/search/?api=1&query=Zamkowa%2C%2033-100%20Tarn%C3%B3w'], ['Instagram', 'https://www.instagram.com/masazejakw7niebie/']],
  },
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona gabinetu. Ceny i opinie z Booksy, stan na 29.12.2026.',
})
