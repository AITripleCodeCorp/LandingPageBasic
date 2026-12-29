// Greentar Ogrody Rafał Wieczorek, Koszyce Wielkie. Dane z greentar.pl, ocena z Map Google, stan na 29.12.2026.
export const firma = {
  strona: '/demo-nieoficjalne-Greentar',
  nazwa: 'Greentar Ogrody',
  telefon: '505 687 459',
  adres: ['Stanisława Mikołajczyka 24B', '33-111 Koszyce Wielkie'],
  mapa: 'https://www.google.com/maps/search/?api=1&query=Greentar+Ogrody%2C+Miko%C5%82ajczyka+24B%2C+Koszyce+Wielkie',
  cta: { tekst: 'Zadzwoń do nas', krotko: '505 687 459', href: 'tel:+48505687459' },
  profile: [['greentar.biuro@gmail.com', 'mailto:greentar.biuro@gmail.com'], ['Facebook', 'https://www.facebook.com/ogrodygreentar']],
  uwaga: 'Pracujemy dla osób prywatnych, firm i instytucji.',
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy Greentar. Dane z greentar.pl i Map Google, stan na 29.12.2026. Ogrody na stronie są narysowane, to nie są realizacje firmy.',
}
export const uslugi = {
  projekt: ['Projektowanie ogrodów', 'Koncepcja rysowana odręcznie, dobór roślin, nawierzchni, oświetlenia i wody.'],
  budowa: ['Budowa ogrodów', 'Z naszego projektu albo z projektu innej firmy.'],
  nawadnianie: ['Automatyczne nawadnianie', 'Projektujemy i budujemy całe systemy.'],
  woda: ['Woda w ogrodzie', 'Stawy, kaskady i oczka wodne.'],
  bruk: ['Prace ziemne i brukarskie', 'Koparko-ładowarki, ścieżki i nawierzchnie.'],
  pielegnacja: ['Pielęgnacja ogrodów', 'Abonament z wizytami ogrodnika przez cały rok.'],
  wycinka: ['Wycinka drzew', 'Usuwamy drzewa, które trzeba wyciąć.'],
  zabytki: ['Tereny pod opieką konserwatora', 'Mamy doświadczenie we współpracy z konserwatorem zabytków.'],
}
/** Etapy budowy z greentar.pl */
export const etapy = [
  ['Oglądamy teren', 'Robimy zdjęcia, sprawdzamy budynki i rośliny. Pytamy, co lubisz.'],
  ['Rysujemy projekt', 'Dobieramy rośliny, nawierzchnie, światło i wodę.'],
  ['Porządkujemy działkę', 'Usuwamy gruz, karczujemy i odchwaszczamy.'],
  ['Budujemy to, co stałe', 'Ścieżki, oczko wodne, małą architekturę, nawadnianie i światło.'],
  ['Sadzimy rośliny', 'Najpierw drzewa, krzewy i byliny. Trawnik zakładamy na końcu.'],
]
/** Pakiety abonamentu, miesiące orientacyjnie według pór roku */
export const pakiety = [
  { id: 'wiosna', nazwa: 'Wiosenne Przebudzenie', kiedy: 'Wiosna', lista: ['Porządki po zimie', 'Nawożenie', 'Prześwietlanie roślin', 'Wertykulacja i aeracja trawnika'] },
  { id: 'trawnik', nazwa: 'Trawnikowy Raj', kiedy: 'Cały sezon', lista: ['Koszenie', 'Aeracja lub wertykulacja', 'Nawożenie', 'Wywóz odpadów', 'Piaskowanie lub wapnowanie, jeśli trzeba'] },
  { id: 'lato', nazwa: 'Letnie SPA', kiedy: 'Lato', lista: ['Kompleksowe nawożenie', 'Opryski przeciw chorobom', 'Koszenie i odnowa zaniedbanych trawników', 'Porady, jak dbać o ogród'] },
  { id: 'jesien', nazwa: 'Jesienne Wariacje Kolorów', kiedy: 'Jesień', lista: ['Sprzątanie liści i rabat', 'Ostatnie opryski', 'Nawozy jesienne', 'Spis roślin'] },
  { id: 'zima', nazwa: 'Zimowe Otulenie', kiedy: 'Zima', lista: ['Przygotowanie roślin do zimy', 'Zabezpieczenie wrażliwych gatunków', 'Okrycie geowłókniną'] },
]
