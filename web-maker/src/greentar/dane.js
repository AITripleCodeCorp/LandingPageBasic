// Greentar, wersje ze zdjęciami. Zdjęcia, projekty i oferta z greentar.pl, stan na 30.12.2026.
// Podpisy opisują to, co widać. Etapy ułożone w kolejności zdjęć z galerii firmy.
import { firma as f, etapy, pakiety } from '../firmy/greentar.js'
import { zdjecia } from '../zdjecia.js'
import wymiary from './wymiary.json'

export { etapy, pakiety }
export const firma = { ...f, stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Greentar. Zdjęcia, projekty i oferta z greentar.pl, telefon i adres z Map Google, stan na 30.12.2026.' }
export const { img, duze, src } = zdjecia('greentar/foto', wymiary)

export const OFERTA = [
  ['Projekty ogrodów', 'Koncepcja rysowana odręcznie, dobór roślin, nawierzchni, światła i wody.', 'projekt-11'],
  ['Budowa ogrodów', 'Z naszego projektu albo z projektu innej firmy.', 'ogrod4-3'],
  ['Automatyczne nawadnianie', 'Systemy Rain Bird, Hunter i Toro.', 'woda-1'],
  ['Woda w ogrodzie', 'Stawy, kaskady i oczka wodne.', 'ogrod2-6'],
  ['Prace ziemne i brukarskie', 'Koparko-ładowarki, ścieżki i nawierzchnie.', 'bruk-5'],
  ['Pielęgnacja', 'Abonament z wizytami ogrodnika przez cały rok.', 'opieka-10'],
]
/** Ogrody: foto to [plik, podpis, etap], etapy: 0 przed, 1 prace, 2 gotowe */
export const OGRODY = [
  { id: 3, nazwa: 'Ogród z altaną', opis: 'Stary trawnik i korzenie zniknęły, a wokół altany jest nowa zieleń.', foto: [['ogrod3-1', 'Stary trawnik', 0], ['ogrod3-2', 'Wyciągamy korzenie', 1], ['ogrod3-3', 'Zdejmujemy starą darń', 1], ['ogrod3-4', 'Ziemia wyrównana pod trawnik', 1], ['ogrod3-5', 'Trawa już rośnie', 2], ['ogrod3-6', 'Trawnik przy podjeździe', 2], ['ogrod3-7', 'Ścieżka z kamieni do altany', 2], ['ogrod3-8', 'Rząd tui wzdłuż płotu', 2]] },
  { id: 2, nazwa: 'Ogród z mostkiem', opis: 'Z pustego placu powstał ogród z kamienną kaskadą i drewnianym mostkiem.', foto: [['ogrod2-2', 'Pusty plac z kilkoma drzewami', 0], ['ogrod2-3', 'Wywrotka i koparka na działce', 1], ['ogrod2-4', 'Pierwsze rabaty i kamienie', 1], ['ogrod2-5', 'Ścieżka przez trawnik', 2], ['ogrod2-6', 'Kaskada z kamieni', 2], ['ogrod2-8', 'Mostek i rabata', 2], ['ogrod2-9', 'Biały żwir wokół krzewu', 2]] },
  { id: 4, nazwa: 'Trawnik z rolki', opis: 'Goła ziemia przy nowym domu, a na końcu równy trawnik i rabata ze skałą.', foto: [['ogrod4-1', 'Goła ziemia', 0], ['ogrod4-2', 'Tuje posadzone dookoła', 1], ['ogrod4-3', 'Rozkładamy rolki', 1], ['ogrod4-4', 'Rolka z bliska', 1], ['ogrod4-5', 'Ostatnie pasy trawy', 1], ['ogrod4-6', 'Gotowy trawnik', 2], ['ogrod4-7', 'Rabata ze skałą', 2], ['ogrod4-9', 'Tuje w białym kamieniu', 2]] },
  { id: 1, nazwa: 'Skwer przy ulicy', opis: 'Zarośnięty kąt przed budynkiem zamieniliśmy w jasny skwer z ławką.', foto: [['ogrod1-1', 'Zarośnięty skwer', 0], ['ogrod1-2', 'Teren oczyszczony', 1], ['ogrod1-3', 'Rabaty i ziemia pod trawnik', 1], ['ogrod1-5', 'Kamienna ścieżka i ławka', 2], ['ogrod1-6', 'Rabata w białym żwirze', 2]] },
  { id: 5, nazwa: 'Trawnik z siewu', opis: 'Od gruzu na działce do gęstej trawy wzdłuż domu.', foto: [['ogrod5-1', 'Ziemia po budowie', 0], ['ogrod5-2', 'Spulchniamy ziemię', 1], ['ogrod5-4', 'Wyrównujemy i siejemy', 1], ['ogrod5-6', 'Pierwsze podlewanie', 1], ['ogrod5-7', 'Trawa wzdłuż kostki', 2], ['ogrod5-8', 'Gęsty trawnik', 2]] },
]
export const PROJEKTY = [['projekt-11', 'Szkic ogrodu przy domu'], ['projekt-1', 'Wizualizacja z altaną'], ['projekt-10', 'Plan dużego ogrodu'], ['projekt-13', 'Plan ogrodu z basenem'], ['projekt-3', 'Rabata, układ falisty'], ['projekt-4', 'Rabata, układ w romby'], ['projekt-2', 'Długa działka, plan i widoki'], ['projekt-5', 'Plan wąskiej działki'], ['projekt-6', 'Plan pasa zieleni'], ['projekt-12', 'Rysunek techniczny']]
export const ETAPY = etapy.map(([n, o], i) => [n, o, ['ogrod2-2', 'projekt-7', 'ogrod3-2', 'woda-7', 'ogrod4-4'][i]])
