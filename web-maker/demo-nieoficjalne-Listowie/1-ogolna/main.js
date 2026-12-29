import { zabiegi } from '../../src/oferta.js'
import { ogolna } from '../../src/ogolna.js'

const tel = 'tel:+48000000000'
const grupy = { nawilzanie: 'Nawilżanie', oczyszczanie: 'Oczyszczanie', relaks: 'Relaks', brwi: 'Brwi' }

ogolna({
  salon: '/demo-nieoficjalne-Listowie',
  nazwa: 'Listowie',
  tytul: 'Gabinet kosmetyczny w Krakowie',
  opis: 'Robimy zabiegi na twarz z użyciem roślin, olejów i miodu. Najpierw oglądamy skórę, potem wybieramy zabieg.',
  cta: { tekst: 'Zadzwoń i umów wizytę', krotko: 'Zadzwoń', href: tel },
  zdjecie: { img: 'pokoj-1800.webp', alt: 'Pokój zabiegowy z łóżkiem, drewnianym sufitem i jasnymi zasłonami' },
  fakty: [['Adres', 'ul. Przykładowa 12, Kraków'], ['Godziny', 'Pon.–pt. 9:00–19:00, sob. 9:00–14:00'], ['Telefon', '000 000 000'], ['Przed zabiegiem', 'Rozmowa i obejrzenie skóry']],
  karty: [
    { grupa: 'nawilzanie', img: 'miod-1800.webp', alt: 'Miód w ceramicznej miseczce', opis: 'Maska miodowa, trzy warstwy nawilżenia albo krem mieszany na miejscu.' },
    { grupa: 'relaks', img: 'pipeta-1800.webp', alt: 'Olejek nabierany pipetą z buteleczki', opis: 'Powolny masaż twarzy, szyi i karku na ciepłym oleju.' },
    { grupa: 'brwi', img: 'portret-1800.webp', alt: 'Twarz kobiety z podkreślonymi brwiami', opis: 'Kształt dobrany do twarzy, kolor do włosów.' },
  ],
  cennik: Object.entries(grupy).map(([id, nazwa]) => ({ id, nazwa, uslugi: zabiegi.filter((z) => z.grupa === id).map((z) => ({ ...z, ceny: [[z.czas, z.cena]] })) })),
  onas: {
    img: 'sloiczek-1800.webp', alt: 'Otwarty słoiczek kremu w dłoniach',
    tytul: 'Krem mieszamy przy Tobie',
    tekst: ['Dobieramy bazę i oleje do Twojej skóry, a słoiczek zabierasz do domu.'],
    lista: ['Konsultacja przed każdym zabiegiem', 'Produkty na bazie roślin', 'Jeden pokój, jedna osoba naraz'],
  },
  wstawka: { tytul: 'Pierwsza wizyta zaczyna się od rozmowy', tekst: 'Pytamy o alergie, leki i to, czego używasz w domu. Jeśli wybrany zabieg nie pasuje, proponujemy inny.' },
  kontakt: {
    adres: 'ul. Przykładowa 12<br>30-000 Kraków',
    godziny: [['Poniedziałek–piątek', '9:00–19:00'], ['Sobota', '9:00–14:00'], ['Niedziela', 'nieczynne']],
    linki: [['000 000 000', tel], ['kontakt@listowie.example', 'mailto:kontakt@listowie.example']],
  },
  stopka: 'Projekt demonstracyjny, gabinet jest zmyślony. Zdjęcia: formulatehealth i Shixart1985 (CC BY 2.0), Paradisus Bali (CC BY-SA 4.0), Unsplash.',
})
