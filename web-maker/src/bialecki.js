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
