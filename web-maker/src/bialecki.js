// Oferta Masażu u Bialeckiego, wspólna dla wszystkich wersji strony.
// Źródło: profil na Booksy, stan na 29.12.2026.
// Krótkie słowa nie zostają same na końcu linii
const bezSierot = (t) => t.replace(/(^| )([aiouwz]) /gi, '$1$2\u00a0')

export const grupy = [
  { id: 'plecy', nazwa: 'Plecy', dla: 'Dla osób, które dużo siedzą przy komputerze, pracują z klientami albo spędzają długie godziny za kierownicą.', uslugi: [
    { nazwa: 'Klasyczny masaż pleców', opis: 'Plecy i szyja', czas: 40, cena: 100 },
    { nazwa: 'Plecy z gorącymi kamieniami', opis: 'Klasyczny masaż pleców i szyi, potem gorące kamienie', czas: 60, cena: 130 },
    { nazwa: 'Plecy z bańkami chińskimi', opis: 'Klasyczny masaż pleców i praca bańką na napiętych mięśniach', czas: 60, cena: 130 },
    { nazwa: 'Plecy z elementami tajskiego', opis: 'Plecy i szyja, gorące kamienie, bańki i elementy masażu tajskiego w ubraniu', czas: 90, cena: 160 },
  ] },
  { id: 'nogi', nazwa: 'Nogi', dla: 'Dla nóg zmęczonych po pracy, po całym dniu siedzenia albo po treningu.', uslugi: [
    { nazwa: 'Klasyczny masaż nóg', opis: 'Nogi i dolny odcinek pleców', czas: 50, cena: 130 },
    { nazwa: 'Nogi z elementami tajskiego', opis: 'Nogi, dolny odcinek pleców i elementy masażu tajskiego w ubraniu', czas: 90, cena: 160 },
  ] },
  { id: 'twarz', nazwa: 'Twarz', dla: 'Dla osób, które chcą rozluźnić mięśnie twarzy i zadbać o wygląd skóry.', uslugi: [
    { nazwa: 'Masaż twarzy Kobido', opis: 'Twarz, kark, szyja i głowa', czas: 45, cena: 120 },
    { nazwa: 'SPA dla twarzy', opis: 'Kobido, masaż plastyczny i Gua Sha, do tego kark, szyja, głowa, ręce i maska', czas: 90, cena: 220 },
  ] },
  { id: 'cialo', nazwa: 'Całe ciało', dla: 'Dla osób zmęczonych stresem i pracą, które chcą po prostu odpocząć.', uslugi: [
    { nazwa: 'Relaksacyjny, tył ciała', opis: 'Plecy, szyja, kark, ramiona i tył nóg', czas: 60, cena: 130 },
    { nazwa: 'Relaksacyjny całego ciała', opis: 'Plecy, szyja, ręce, nogi i głowa', czas: 90, cena: 160 },
    { nazwa: 'Całe ciało z elementami tajskiego', opis: 'Plecy, szyja, ręce, nogi i głowa oraz elementy masażu tajskiego w ubraniu', czas: 100, cena: 180 },
  ] },
  { id: 'tajski', nazwa: 'Tajski w ubraniu', dla: 'Ucisk, rozciąganie i ruch stawów, bez olejków. Załóż koszulkę, długie spodnie lub legginsy i skarpetki.', uslugi: [
    { nazwa: 'Masaż tajski w ubraniu', opis: 'Rozciąganie całego ciała, nazywane jogą dla leniwych', czas: 60, cena: 140 },
  ] },
].map((g) => ({ ...g, dla: bezSierot(g.dla), uslugi: g.uslugi.map((u) => ({ ...u, nazwa: bezSierot(u.nazwa), opis: bezSierot(u.opis) })) }))

export const uslugi = grupy.flatMap((g) => g.uslugi.map((u) => ({ ...u, grupa: g.id })))

// cena = za cały pakiet, już po rabacie 10%
export const pakiety = [
  { co: 'pleców', ile: 3, czas: 40, cena: 270 },
  { co: 'pleców', ile: 5, czas: 40, cena: 450 },
  { co: 'pleców', ile: 5, czas: 60, cena: 585 },
  { co: 'nóg', ile: 5, czas: 50, cena: 585 },
  { co: 'twarzy', ile: 5, czas: 45, cena: 540 },
  { co: 'twarzy', ile: 5, czas: 90, cena: 990 },
  { co: 'całego ciała', ile: 3, czas: 60, cena: 351 },
  { co: 'całego ciała', ile: 5, czas: 60, cena: 585 },
  { co: 'całego ciała', ile: 5, czas: 90, cena: 720 },
]

// Krótkie fragmenty opinii z oceną 5/5, wszystkie są na Booksy (58 piątek i jedna trójka)
export const opinie = [
  ['Joanna', 'całe ciało i tajski', 'listopad 2026', 'wyszłam po masażu rozluźniona jak galaretka'],
  ['Grzegorz', 'masaż pleców', 'czerwiec 2026', 'Coś dla ciała oraz dla ducha'],
  ['Patrycja', 'plecy i gorące kamienie', 'październik 2026', 'Czułam się zaopiekowana i zadbana'],
  ['Andrzej', 'masaż całego ciała', 'czerwiec 2026', 'czułem się jak nowo narodzony'],
  ['Mariia', 'masaż całego ciała', 'listopad 2026', 'Półtorej godziny błogiego relaksu!'],
  ['Monika', 'masaż twarzy', 'sierpień 2026', 'Higiena i technika na wysokim poziomie'],
  ['Magda', 'masaż pleców', 'lipiec 2026', 'moje plecy miały w końcu chwile relaksu'],
  ['Anna', 'masaż twarzy', 'grudzień 2026', 'Jak zawsze super przyjemnie i profesjonalnie'],
  ['Filip', 'masaż całego ciała', 'maj 2026', 'miło, profesjonalnie i w rozsądnej cenie'],
  ['Małgorzata', 'masaż całego ciała', 'czerwiec 2026', 'to był strzał w dziesiątkę'],
  ['Marzena', 'plecy i gorące kamienie', 'wrzesień 2026', 'Po masażu maksymalne odprężenie'],
  ['Iwona', 'masaż twarzy', 'maj 2026', 'pełna spokoju i relaksu'],
  ['Justyna', 'masaż całego ciała', 'czerwiec 2026', 'miła atmosfera i przystępne ceny'],
  ['Ola', 'masaż całego ciała', 'czerwiec 2026', 'Regeneracja idealna'],
].map(([imie, zabieg, kiedy, tekst]) => ({ imie, zabieg, kiedy, tekst: (/^\p{Ll}/u.test(tekst) ? '…' : '') + bezSierot(tekst) }))

export const masaze = (n) => `${n} ${n < 5 ? 'masaże' : 'masaży'}`
export const pierwsza = (cena) => Math.round(cena * 0.8)

export const BOOKSY = 'https://booksy.com/pl-pl/343534_masaz-u-bialeckiego_masaz_10272_tarnow'
export const OCENA = '5,0 na Booksy, 59 opinii'

// Dane gabinetu dla wersji ze zdjęciami. Telefon i mail są z Facebooka.
export const firma = {
  strona: '/demo-nieoficjalne-MasazUBialeckiego',
  nazwa: 'Masaż u Bialeckiego',
  telefon: '575 821 876',
  cta: { tekst: 'Umów na Booksy', krotko: 'Umów na Booksy', href: BOOKSY },
  adres: ['Targowa 9/3', '33-100 Tarnów'],
  godziny: [['Codziennie', '8:00–21:00']],
  uwaga: 'Przyjmuję tylko po wcześniejszej rezerwacji.',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Targowa%209%2F3%2C%2033-100%20Tarn%C3%B3w',
  profile: [['Umów na Booksy', BOOKSY], ['denisbialecki97@gmail.com', 'mailto:denisbialecki97@gmail.com'], ['Facebook', 'https://www.facebook.com/share/17UJBha9uZ/']],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona gabinetu. Ceny i opinie z Booksy, stan na 29.12.2026. Zdjęcia gabinetu pochodzą z profilu na Booksy. Zdjęcia podpisane jako poglądowe nie pokazują gabinetu ani klientów.',
  autorzy: [
    ['olejek', 'formulatehealth', 'https://commons.wikimedia.org/wiki/File:Taking_rosemary_oil_from_a_bottle.jpg', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'],
    ['kamienie', 'Daniela', 'https://commons.wikimedia.org/wiki/File:Massage_at_Witches_Falls_Cottages_(cropped).jpg', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'],
    ['ręcznik', 'City Foodsters', 'https://commons.wikimedia.org/wiki/File:Menu_and_Hot_Towel_(16643863897).jpg', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'],
  ],
}

// Zdjęcia: [alt, szerokość, wysokość, czy poglądowe]. Poglądowe zawsze mają o tym podpis.
export const ZDJECIA = {
  kark: ['Dłonie masażysty na karku', 853, 853, true],
  dlon: ['Masaż dłoni', 853, 853, true],
  stopa: ['Masaż stopy', 854, 854, true],
  olejek: ['Dłoń z zakraplaczem nad butelką olejku, obok gałązka rozmarynu', 1600, 1067, true],
  kamienie: ['Gorące kamienie na plecach', 660, 370, true],
  recznik: ['Zwinięty biały ręcznik na drewnianej desce', 700, 948, true],
  gabinet: ['Łóżko do masażu, lampka i regał w moim gabinecie', 650, 900, false],
  'gabinet-reczniki': ['Łóżko do masażu i ręczniki w moim gabinecie', 660, 1100, false],
  denis: ['Denis Bialecki w białej koszulce', 880, 1024, false],
}

export const KROKI = [
  ['Rezerwujesz', 'Wybierasz zabieg i godzinę na Booksy.'],
  ['Przychodzisz', 'Kapcie i świeże prześcieradło już czekają.'],
  ['Mówisz, co jest spięte', 'Dopasuję siłę nacisku.'],
  ['Odpoczywasz', 'Resztą zajmuję się ja.'],
]
