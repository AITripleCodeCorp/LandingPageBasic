// Awin, wersje ze zdjęciami. Zdjęcia kuchni i oferta z awin.pl, godziny z Map Google, stan na 30.12.2026.
// Nazwy kuchni i kolory opisują to, co widać na zdjęciach. Numer id to numer galerii na awin.pl.
import { firma as f, fronty, marki } from '../firmy/awin.js'
import { zdjecia } from '../zdjecia.js'
import wymiary from './wymiary.json'

export { fronty, marki }
export const firma = { ...f, stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Awin. Zdjęcia kuchni i oferta z awin.pl, godziny z Map Google, stan na 30.12.2026.' }
export const { img, duze, src } = zdjecia('awin/foto', wymiary)
export const BLATY = ['Granit', 'Kronopol', 'Corian', 'Pfleiderer']

export const OFERTA = [
  ['Kuchnie na wymiar', 'Mierzymy, projektujemy, przywozimy i montujemy.', 'k100-1064'],
  ['Kuchnie Nobilia', 'Meble niemieckiego producenta.', null],
  ['Sprzęt AGD', 'Do zabudowy i wolnostojący.', 'k91-985'],
  ['Szafy wnękowe', 'Przesuwne drzwi, dopasowane do wnęki.', 'szafa'],
  ['Granit i marmur', 'Blaty, parapety i schody.', 'k83-919'],
]
export const KROKI = [['Pomiar', 'Przyjeżdżamy i mierzymy kuchnię.'], ['Projekt', 'Doradzamy układ, fronty, blat i sprzęt.'], ['Transport', 'Przywozimy gotowe meble.'], ['Montaż', 'Skręcamy, ustawiamy i podłączamy szafki do końca.']]

/** Kuchnie: front i blat to kolory do wyszukiwania w wersji 4, foto to [plik, podpis] */
export const KUCHNIE = [
  { id: 100, nazwa: 'Biała z orzechowym blatem', front: 'bialy', blat: ['drewno'], opis: 'Wysoka zabudowa po sufit, półwysep do siedzenia i półki w kolorze blatu.', foto: [['k100-1065', 'Widok na całą kuchnię'], ['k100-1066', 'Wysoka zabudowa ze sprzętem'], ['k100-1064', 'Półwysep z krzesłami'], ['k100-1071', 'Narożnik z półkami'], ['k100-1067', 'Zabudowa i stół'], ['k100-1070', 'Czarny zlew w blacie'], ['k100-1069', 'Światło pod szafkami'], ['k100-1073', 'Blat schodzi do podłogi']] },
  { id: 84, nazwa: 'Czarna z łukowym barem', front: 'czarny', blat: ['jasny', 'ciemny'], opis: 'Bar wygięty w łuk, drewno z mocnym rysunkiem i zielona ściana.', foto: [['k84-925', 'Łukowy bar'], ['k84-929', 'Czarne szafki pod oknem'], ['k84-930', 'Bar od strony salonu'], ['k84-927', 'Front baru z bliska'], ['k84-928', 'Drewno i czerń']] },
  { id: 71, nazwa: 'Czerwona na wysoki połysk', front: 'czerwony', blat: ['ciemny'], opis: 'Czerwony dół, jasna góra i ciemny blat między nimi.', foto: [['k71-775', 'Ciąg z płytą i okapem'], ['k71-776', 'Kuchnia w literę L'], ['k71-787', 'Szuflady w narożniku'], ['k71-780', 'Słupek ze sprzętem'], ['k71-779', 'Wkład na sztućce']] },
  { id: 92, nazwa: 'Biała na tle cegły', front: 'bialy', blat: ['jasny'], opis: 'Gładkie fronty bez uchwytów i wyspa pośrodku.', foto: [['k92-994', 'Cegła między szafkami'], ['k92-1003', 'Wyspa i okno'], ['k92-991', 'Wyspa z bliska'], ['k92-990', 'Słupek z piekarnikiem'], ['k92-993', 'Wejście do kuchni'], ['k92-997', 'Zlew w jasnym blacie']] },
  { id: 81, nazwa: 'Klasyczna z ciemnego drewna', front: 'drewno', blat: ['jasny'], opis: 'Frezowane fronty, witryny i kolumna przy barku.', foto: [['k81-893', 'Kuchnia od wejścia'], ['k81-901', 'Zabudowa narożna'], ['k81-895', 'Barek z kolumną'], ['k81-902', 'Okap w zabudowie'], ['k81-896', 'Lodówka w drewnianej ramie']] },
  { id: 97, nazwa: 'Biała z wyspą przy oknie', front: 'bialy', blat: ['jasny'], opis: 'Ściana gładkich frontów, a gotowanie i zlew na wyspie.', foto: [['k97-1035', 'Wyspa i widok za oknem'], ['k97-1046', 'Zlew i płyta na wyspie'], ['k97-1037', 'Ściana gładkich frontów'], ['k97-1042', 'Biały zlew'], ['k97-1041', 'Piekarnik w zabudowie']] },
  { id: 95, nazwa: 'Biała z pasem drewna', front: 'bialy', blat: ['ciemny'], opis: 'Drewniany pas biegnie przez wszystkie dolne szuflady.', foto: [['k95-1015', 'Pas drewna w narożniku'], ['k95-1014', 'Płyta i okap'], ['k95-1016', 'Półwysep z półką na wino'], ['k95-1025', 'Pas drewna z bliska'], ['k95-1019', 'Półka na wino']] },
  { id: 73, nazwa: 'Czarna z jasnym blatem', front: 'czarny', blat: ['jasny'], opis: 'Czarne szuflady pod dużym oknem i jasna ściana.', foto: [['k73-814', 'Zabudowa pod oknem'], ['k73-802', 'Płyta i szafki górne'], ['k73-809', 'Słupek ze sprzętem'], ['k73-810', 'Jasny blat w narożniku']] },
  { id: 96, nazwa: 'Biała z ciemną ścianą', front: 'bialy', blat: ['drewno'], opis: 'Ciemna okładzina za okapem i podświetlenie dookoła.', foto: [['k96-1032', 'Podświetlona ściana'], ['k96-1027', 'Kuchnia od strony stołu'], ['k96-1030', 'Narożnik ze zlewem'], ['k96-1033', 'Kuchnia ze stołem']] },
  { id: 82, nazwa: 'Biała na czarnej ścianie', front: 'bialy', blat: ['drewno'], opis: 'Czarna ściana, białe fronty i drewniany blat.', foto: [['k82-903', 'Kuchnia z oknem'], ['k82-904', 'Zabudowa narożna'], ['k82-908', 'Płyta i piekarnik'], ['k82-913', 'Podświetlone szafki']] },
  { id: 91, nazwa: 'Biało-szara z barkiem', front: 'bialy', blat: ['ciemny'], opis: 'Szare szafki u góry, białe na dole i barek na dwa krzesła.', foto: [['k91-980', 'Szafki uchylne'], ['k91-985', 'Barek z krzesłami'], ['k91-981', 'Kuchnia od strony barku'], ['k91-986', 'Ciąg z płytą']] },
  { id: 90, nazwa: 'Biało-czarna ze szklaną witryną', front: 'bialy', blat: ['ciemny'], opis: 'Czarny blat na wysoki połysk i witryna na szkło.', foto: [['k90-973', 'Półwysep z czarnym blatem'], ['k90-976', 'Szklana witryna'], ['k90-979', 'Płyta i okap'], ['k90-970', 'Widok od wejścia']] },
  { id: 89, nazwa: 'Biała z lodówką na wino', front: 'bialy', blat: ['ciemny'], opis: 'Ciemny blat, który schodzi do podłogi.', foto: [['k89-961', 'Chłodziarka na wino w zabudowie'], ['k89-969', 'Wyspa z płytą'], ['k89-967', 'Bok wyspy']] },
  { id: 87, nazwa: 'Biała z drewnianym półwyspem', front: 'bialy', blat: ['ciemny', 'drewno'], opis: 'Ten sam rysunek drewna na ścianie i na półwyspie.', foto: [['k87-947', 'Drewno na ścianie i półwyspie'], ['k87-948', 'Zabudowa ze sprzętem'], ['k87-949', 'Półwysep']] },
  { id: 83, nazwa: 'Biała z granitem', front: 'bialy', blat: ['ciemny'], opis: 'Granitowy blat w ziarnisty wzór i szkło na ścianie.', foto: [['k83-914', 'Płyta na granicie'], ['k83-915', 'Szkło na ścianie'], ['k83-921', 'Słupek ze sprzętem'], ['k83-919', 'Granit z bliska']] },
  { id: 75, nazwa: 'Biała z barkiem pod oknem', front: 'bialy', blat: ['jasny'], opis: 'Blat przechodzi w barek i sięga pod okno.', foto: [['k75-833', 'Zabudowa w literę U'], ['k75-834', 'Barek pod oknem'], ['k75-841', 'Miejsce na śniadanie'], ['k75-831', 'Piekarnik i płyta']] },
  { id: 72, nazwa: 'Kremowa z drewnem', front: 'kremowy', blat: ['jasny'], opis: 'Kremowy dół, drewniana góra i wyspa z drewnianym blatem.', foto: [['k72-789', 'Kuchnia z mozaiką'], ['k72-788', 'Okno i piekarnik'], ['k72-792', 'Wyspa']] },
  { id: 70, nazwa: 'Kremowa klasyczna', front: 'kremowy', blat: ['drewno'], opis: 'Frezowane fronty, kratka i otwarte półki na rogu.', foto: [['k70-765', 'Kuchnia od wejścia'], ['k70-766', 'Okap w zabudowie'], ['k70-769', 'Zlew pod oknem'], ['k70-768', 'Półki na rogu']] },
  { id: 68, nazwa: 'Kremowa ze ścianą jak drewno', front: 'kremowy', blat: ['jasny'], opis: 'Ciepła ściana między szafkami i światło od spodu.', foto: [['k68-755', 'Zabudowa narożna'], ['k68-757', 'Piekarnik i szuflady']] },
  { id: 45, nazwa: 'Szara z półwyspem', front: 'szary', blat: ['ciemny'], opis: 'Szare fronty na połysk i ciemny blat.', foto: [['k45-481', 'Ciąg pod oknem'], ['k45-489', 'Półwysep'], ['k45-491', 'Słupek ze sprzętem']] },
]
/** Wnętrza szafek: [plik, nazwa, opis, sposób otwierania] */
export const WNETRZA = [
  ['k89-966', 'Cargo', 'Kosze wyjeżdżają razem z frontem, więc widać zapasy z obu stron.', 'bok'],
  ['k68-761', 'Klapa do góry', 'Front unosi się nad głowę i zostaje otwarty.', 'klapa'],
  ['k72-793', 'Front łamany', 'Składa się na pół, więc nie potrzebuje dużo miejsca.', 'klapa'],
  ['k70-774', 'Klapa z kratką', 'Klasyczny front, nowoczesne otwieranie.', 'klapa'],
  ['k95-1022', 'Wysokie cargo', 'Kilka poziomów w jednej wąskiej szafce.', 'bok'],
  ['k71-779', 'Wkład na sztućce', 'Każda rzecz ma swoją przegródkę.', 'szuflada'],
  ['k45-487', 'Głębokie szuflady', 'Garnki bez schylania się w głąb szafki.', 'szuflada'],
  ['k97-1039', 'Szuflada bez uchwytu', 'Chwytasz za krawędź frontu.', 'szuflada'],
  ['k45-485', 'Półka obrotowa', 'Narożnik wyjeżdża na zewnątrz.', 'drzwi'],
  ['k75-836', 'Karuzela w narożniku', 'Czajnik i garnki podjeżdżają do ręki.', 'drzwi'],
  ['k75-837', 'Kosze pod zlewem', 'Schowane za frontem, wyjeżdżają po otwarciu.', 'drzwi'],
]
