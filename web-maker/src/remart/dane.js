// Rem-Art, wersje ze zdjęciami. Zakres prac i zdjęcia z profilu firmy na Oferteo, godziny i telefon z Map Google, stan na 30.12.2026.
// Podpisy mówią tylko to, co widać na zdjęciach. Nazwy materiałów trzeba potwierdzić z firmą.
import { firma as f } from '../firmy/remart.js'
import { zdjecia } from '../zdjecia.js'
import wymiary from './wymiary.json'

export const firma = { ...f, stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Rem-Art. Zdjęcia i zakres prac z profilu firmy na Oferteo, telefon i godziny z Map Google, stan na 30.12.2026.' }
export const { img, duze, src } = zdjecia('remart/foto', wymiary)

export const USLUGI = [
  ['Remonty łazienek', 'Od instalacji, przez płytki i zabudowę, po światło i armaturę.'],
  ['Wykańczanie nowych budynków', 'Wchodzimy do surowych ścian, oddajemy gotowe wnętrze.'],
  ['Sucha zabudowa', 'Ścianki, sufity, wnęki i półki z płyt gipsowo-kartonowych.'],
  ['Docieplenia poddaszy', 'Ocieplamy i zabudowujemy skosy.'],
  ['Malowanie natryskowe', 'Farba rozpylana równą warstwą, bez śladów wałka.'],
  ['Praca z projektantem', 'Robimy według projektu i ustalamy szczegóły z projektantem wnętrz.'],
]
/** Realizacje: id, nazwa, opis, [plik, podpis] */
export const REALIZACJE = [
  { id: 'kamien', nazwa: 'Złoty kamień i marmur', opis: 'Wysoka łazienka z wolnostojącą wanną, prysznicem za szkłem i kamienną ścianą z podświetlonymi wnękami.', foto: [['calosc', 'Cała łazienka z wejścia'], ['wanna', 'Wanna przy kamiennej ścianie'], ['wneki', 'Podświetlone wnęki w kamieniu'], ['umywalka', 'Szafka z kamiennym blatem i lustro'], ['umywalka-kamien', 'Umywalka z tego samego kamienia'], ['prysznic-front', 'Prysznic za przesuwnym szkłem'], ['prysznic', 'Prysznic i podświetlone lustro'], ['prysznic-wc', 'Drewniana zabudowa nad WC'], ['wanna-bok', 'Kamień z bliska'], ['kamien', 'Ściana przed wstawieniem wanny'], ['calosc-2', 'Widok na wannę i umywalkę'], ['wanna-2', 'Wanna i półki w drewnie']] },
  { id: 'bursztyn', nazwa: 'Bursztynowa ściana', opis: 'Jasna łazienka z jedną mocną ścianą, pionowym światłem i złotą armaturą.', foto: [['bursztyn-2', 'Umywalka przy bursztynowej ścianie'], ['bursztyn-prysznic', 'Prysznic ze złotym profilem'], ['bursztyn-4', 'Światło na ścianie i suficie'], ['bursztyn', 'Okrągłe lustro i kamienny blat'], ['bursztyn-3', 'Widok od wejścia']] },
  { id: 'poddasze', nazwa: 'Łazienka pod skosem', opis: 'Wanna na tle drewnianych lameli, a światło prowadzi po linii dachu i podłogi.', foto: [['poddasze', 'Wanna pod skosem i linia światła']] },
  { id: 'inne', nazwa: 'Inne wnętrza', opis: 'Ceglana ściana, hol i ciemne łazienki.', foto: [['cegla', 'Ściana z cegły w pokoju'], ['hol', 'Hol z oknami dachowymi'], ['cegla-bok', 'Narożnik z cegły'], ['czern', 'Czarno-biała łazienka'], ['czern-umywalka', 'Czarna umywalka i lustro']] },
]
