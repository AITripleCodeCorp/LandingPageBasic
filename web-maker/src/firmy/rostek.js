// Fizjoterapia Natalia Rostek, Tarnów. Dane z publicznych profili, stan na 29.12.2026.
import { mapa } from '../firma.js'

export const znanyLekarz = 'https://www.znanylekarz.pl/natalia-rostek/fizjoterapeuta/tarnow'

export const firma = {
  strona: '/demo-nieoficjalne-NataliaRostek',
  nazwa: 'Fizjoterapia Natalia Rostek',
  adres: ['Czerwona 7, parter', '33-101 Tarnów'],
  mapa: mapa('Czerwona 7, 33-101 Tarnów'),
  telefon: '793 483 985',
  cta: { tekst: 'Zadzwoń i umów wizytę', krotko: '793 483 985', href: 'tel:+48793483985' },
  profile: [['Instagram', 'https://www.instagram.com/rostek.fizjoterapia/'], ['Facebook', 'https://www.facebook.com/rostekfizjoterapia'], ['ZnanyLekarz', znanyLekarz]],
  uwaga: 'Gabinet przyjmuje tylko pacjentów prywatnych. Terminy ustala się przez telefon.',
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona gabinetu Natalii Rostek. Ceny i dane z publicznych profili, stan na 29.12.2026.',
}

/** Zakres pomocy według części ciała. Z tego samego spisu korzystają wszystkie wersje. */
export const obszary = [
  { id: 'glowa', nazwa: 'Głowa i twarz', lista: ['bóle głowy', 'fizjoterapia stomatologiczna i twarzowo-szczękowa'] },
  { id: 'bark', nazwa: 'Bark', lista: ['ból barku', 'rwa barkowa'] },
  { id: 'lokiec', nazwa: 'Łokieć', lista: ['łokieć tenisisty', 'łokieć golfisty'] },
  { id: 'kregoslup', nazwa: 'Kręgosłup', lista: ['bóle i choroby kręgosłupa', 'skoliozy', 'wady postawy'] },
  { id: 'brzuch', nazwa: 'Brzuch', lista: ['rozejście mięśnia prostego brzucha'] },
  { id: 'miednica', nazwa: 'Miednica', lista: ['ból miednicy', 'fizjoterapia uroginekologiczna'] },
  { id: 'biodro', nazwa: 'Biodro', lista: ['ból biodra', 'rwa udowa', 'rwa kulszowa'] },
  { id: 'kolano', nazwa: 'Kolano', lista: ['ból kolan'] },
  { id: 'cale', nazwa: 'Całe ciało', lista: ['stany pourazowe i pooperacyjne', 'kontuzje sportowe', 'zespoły przeciążeniowe', 'zespoły mięśniowo-powięziowe', 'bóle mięśni', 'blizny'] },
]
export const dzieci = ['wady postawy', 'skoliozy', 'wady rozwojowe', 'wcześniactwo']
export const metody = ['kinesiotaping', 'kinezyterapia', 'terapia wisceralna', 'terapia punktów spustowych', 'Fascial Distortion Model', 'suche igłowanie']
