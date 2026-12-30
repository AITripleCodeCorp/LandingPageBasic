// M.K Ogrody, wersje ze zdjęciami. Zdjęcia, opinie i godziny z Map Google, stan na 30.12.2026.
// Zakres prac pochodzi z opisu firmy, zdjęć i opinii klientów, przed wdrożeniem trzeba go potwierdzić z właścicielem.
import { firma as f, OTWARTE } from '../firmy/mk.js'
import { zdjecia } from '../zdjecia.js'
import wymiary from './wymiary.json'

export { OTWARTE }
export const firma = { ...f, stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy M.K Ogrody. Zdjęcia, opinie i godziny z Map Google, stan na 30.12.2026.' }
export const { img, duze, src } = zdjecia('mk/foto', wymiary)

export const PRACE = [
  ['Zakładanie ogrodów', 'Od wyrównania terenu po gotowy trawnik i rabaty.', 'brzozy'],
  ['Projekt i doradztwo', 'Podpowiadamy, co posadzić i gdzie.', 'rabata'],
  ['Sadzenie', 'Pojedyncze krzewy, żywopłoty i całe rabaty.', 'sadzenie'],
  ['Przycinanie', 'Żywopłoty, drzewa i krzewy.', 'zywoplot'],
  ['Koszenie i opieka', 'Raz albo regularnie, przez cały sezon.', 'niwaki'],
  ['Prace ziemne', 'Koparka, nowa ziemia i równanie działki.', 'koparka'],
]
export const FOTO = [['brzozy', 'Brzozy w korze i nowy trawnik'], ['niwaki', 'Drzewko formowane na trawniku'], ['rabata', 'Rabata z kory i kolorowego kamienia'], ['kora', 'Trawy i szałwia w korze'], ['podjazd', 'Rabata wzdłuż podjazdu'], ['sadzenie', 'Sadzimy krzewy przy budynku'], ['taczka', 'Rozwozimy ziemię'], ['zywoplot', 'Wysoki żywopłot do przycięcia'], ['koparka', 'Równamy teren koparką'], ['trzy-etapy', 'Pole w trakcie prac, po usłudze i sześć tygodni później']]
/** Krótkie fragmenty publicznych opinii z Google: [cytat, autor, zdjęcie, o czym] */
export const OPINIE = [
  ['Konkretny, słowny, zawsze oddzwoni', 'Sylwia Skupin', 'zywoplot', 'Stała opieka nad ogrodem'],
  ['Praca wykonana w 100% tak jak chciałem', 'Piotr Kiełbasa', 'rabata', 'Efekt zgodny z ustaleniami'],
]
