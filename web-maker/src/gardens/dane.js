// Treści z ogrody-gardens.pl, stan na 29.12.2026
import { tw } from './spacje.js'

export const TEL = '695 790 839'
export const TEL_HREF = 'tel:+48695790839'
export const MAIL = 'ogrody.gardens@gmail.com'

// Ten sam „Zakres działalności”, który firma ma dziś na stronie. foto: album i numer zdjęcia.
export const ZAKRES = tw([
  { nazwa: 'Realizacja ogrodów', opis: 'Małe i duże, nowoczesne i klasyczne. Przebudowujemy też ogrody, które już istnieją.', foto: 'skandynawski-1', album: 'skandynawski' },
  { nazwa: 'Projektowanie', opis: 'Na etapie koncepcji i kosztorysu możesz dowolnie zmieniać wygląd ogrodu.', foto: 'projekty-1', album: 'projekty' },
  { nazwa: 'Wzmacnianie terenu', opis: 'Skarpy i różnice poziomów umacniamy geokratą albo palisadą.', foto: 'skarpa-5', album: 'skarpa' },
  { nazwa: 'Automatyczne nawadnianie', opis: 'Zraszacze, sterownik i cała instalacja pod trawnikiem.', foto: 'nawadnianie-1', album: 'nawadnianie' },
  { nazwa: 'Układanie tarasów', opis: 'Z kostki brukowej, kamienia naturalnego albo drewna.', foto: 'tarasy-1', album: 'tarasy' },
  { nazwa: 'Zakładanie trawników', opis: 'Z siewu albo z rolki, razem z przygotowaniem ziemi.', foto: 'wisnicz-1', album: 'rolka' },
  { nazwa: 'Izolacja fundamentów', opis: 'Izolacja termiczna razem z odwodnieniem.', foto: 'izolacja-1', album: 'izolacja' },
  { nazwa: 'Glebogryzarka separacyjna', opis: 'Przygotowanie ziemi pod trawnik.', foto: 'maszyny-9', album: 'maszyny' },
  { nazwa: 'Ładowarko-koparka Avant', opis: 'Nowoczesna maszyna do prac w ogrodzie.', foto: 'maszyny-2', album: 'maszyny' },
  { nazwa: 'Ogrodzenia panelowe', opis: 'Montaż ogrodzeń razem z urządzeniem działki.', foto: 'tarnow2025-5', album: 'tarnow2025' },
])

export const OFERTA = tw([
  ['Ogród', ['Kompleksowe wykonanie ogrodu', 'Projekt', 'Trawniki z siewu i z rolki', 'Kompozycje rabatowe', 'Siatka przeciw kretom']],
  ['Woda i światło', ['Automatyczne nawadnianie', 'Odwodnienie terenu', 'Oświetlenie ogrodu']],
  ['Kostka, tarasy, skarpy', ['Tarasy z kostki, kamienia i drewna', 'Usługi brukarskie i budowlane', 'Skarpy: geokrata lub palisady', 'Utwardzanie pod wjazdy, korytowanie', 'Izolacja termiczna fundamentów']],
  ['Maszyny i transport', ['Miniładowarka Avant', 'Minikoparka kołowa', 'Minitraktorek Iseki, który nie niszczy kostki', 'Glebogryzarka separacyjna', 'Widły do palet', 'Wywrotka i przewóz towarów']],
])

export const PIELEGNACJA = tw(['Utrzymanie i renowacja trawników', 'Odchwaszczanie', 'Nawożenie', 'Zwalczanie patogenów roślin', 'Zabezpieczanie roślin na zimę', 'Wertykulacja trawników'])

export const MASZYNY = tw([['maszyny-1', 'Avant i Iseki przy pracy'], ['maszyny-2', 'Miniładowarka Avant'], ['maszyny-3', 'Iseki z wywrotką'], ['maszyny-4', 'Równanie działki'], ['maszyny-8', 'Minikoparka'], ['maszyny-6', 'Dwa minitraktorki']])

export const FILMY = [
  ['etapy', 'Q_7hOdax8KU', 'Aranżacja ogrodu, etapy'],
  ['darn', 'OqxndON-vxI', 'Jak usunąć starą darń'],
  ['teren', 'PFMCiSVPek8', 'Jak wyrównać działkę'],
  ['trawa', '2ukXzsi24Ec', 'Jak przyciąć trawę ozdobną'],
]

export const FILTRY = [['', 'Wszystkie'], ['ogrody', 'Ogrody'], ['trawniki', 'Trawniki'], ['tarasy', 'Tarasy i kostka'], ['skarpy', 'Skarpy i murki'], ['nawadnianie', 'Nawadnianie'], ['maszyny', 'Maszyny']]
