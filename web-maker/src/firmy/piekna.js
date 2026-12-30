// „Piękna i Bestia” salon groomerski, Tarnów. Dane z Booksy, sprawdzone 30.12.2026.
import { mapa } from '../firma.js'

export const booksy = 'https://booksy.com/pl-pl/346359_piekna-i-bestia-salon-groomerski-groomer_zwierzaki_10272_tarnow'

export const firma = {
  strona: '/demo-nieoficjalne-PieknaIBestia',
  nazwa: 'Piękna i Bestia',
  adres: ['Klikowska 4/1', '33-100 Tarnów'],
  mapa: mapa('Klikowska 4/1, 33-100 Tarnów'),
  telefon: '660 944 554',
  cta: { tekst: 'Umów na Booksy', krotko: 'Umów na Booksy', href: booksy },
  godziny: [['Poniedziałek, czwartek', '9:00–17:00'], ['Wtorek, środa', '9:00–15:00'], ['Sobota', '12:00–15:00'], ['Piątek, niedziela', 'nieczynne']],
  // Godziny świąteczne znikają same po 8.01.2027
  uwaga: Date.now() < new Date(2027, 0, 9) ? 'Zamknięte 31.12, 2.01 i 6.01. W piątek 8.01 wyjątkowo otwarte 9:00–15:00.' : '',
  profile: [['Umów na Booksy', booksy], ['Instagram', 'https://www.instagram.com/piekna_i_bestia_tarnow/'], ['Facebook', 'https://www.facebook.com/profile.php?id=61575599619734']],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona salonu Piękna i Bestia. Ceny, godziny i opinie z Booksy, stan na 30.12.2026. Zdjęcia zwierząt i salonu pochodzą z profili salonu na Facebooku, Instagramie i Booksy.',
}

// Ceny „od”: [Standard, Premium], czasy tak samo
export const rozmiary = [
  { id: 'mini', nazwa: 'Miniaturowy', waga: 'do\u00a05 kg', do: 5, rasy: 'maltańczyk, chihuahua, shih tzu, york, pomeranian', zabiegi: [
    { nazwa: 'Strzyżenie', ceny: [150, 180], czas: ['1 h 30 min', '2 h'] }, { nazwa: 'Wyczesywanie', ceny: [120, 150], czas: ['1 h', '1 h 30 min'] }] },
  { id: 'maly', nazwa: 'Mały', waga: '5–10 kg', do: 10, rasy: 'bichon frise, west, jamnik, mops', zabiegi: [
    { nazwa: 'Strzyżenie', ceny: [200, 230], czas: ['2 h', '2 h 30 min'] }, { nazwa: 'Trymowanie', ceny: [250, 280], czas: ['2 h 30 min', '3 h'] }, { nazwa: 'Wyczesywanie', ceny: [150, 200], czas: ['1 h 30 min', '2 h'] }] },
  { id: 'sredni', nazwa: 'Średni', waga: '10–20 kg', do: 20, rasy: 'cocker spaniel, lagotto, border collie, beagle', zabiegi: [
    { nazwa: 'Strzyżenie', ceny: [250, 280], czas: ['2 h 30 min', '3 h'] }, { nazwa: 'Trymowanie', ceny: [300, 330], czas: ['3 h', '3 h 30 min'] }, { nazwa: 'Wyczesywanie', ceny: [200, 250], czas: ['2 h', '2 h 30 min'] }] },
  { id: 'duzy', nazwa: 'Duży', waga: '20–35 kg', do: 35, rasy: 'samoyed, owczarek niemiecki, husky, berneńczyk', zabiegi: [
    { nazwa: 'Strzyżenie', ceny: [300, 350], czas: ['3 h', '3 h 30 min'] }, { nazwa: 'Trymowanie', ceny: [350, 400], czas: ['3 h 30 min', '4 h'] }, { nazwa: 'Wyczesywanie', ceny: [250, 300], czas: ['2 h 30 min', '3 h'] }] },
  { id: 'olbrzym', nazwa: 'Olbrzymi', waga: 'powyżej 35 kg', do: 60, rasy: 'bernardyn, nowofundland', zabiegi: [
    { nazwa: 'Wyczesywanie', ceny: [400], czas: ['3 h'] }] },
]
export const pakiety = {
  Standard: 'Kąpiel w szamponie oczyszczającym i dobranym do sierści, suszenie, czesanie, pazurki i uszy.',
  Premium: 'To samo, a do tego odżywka i balsam do opuszków łap.',
}
export const szczeniak = [['do\u00a05 kg', 120], ['5–10 kg', 150], ['10–20 kg', 200]]
export const koty = [['Kot krótkowłosy', 150, '1 h 30 min'], ['Kot długowłosy', 200, '2 h']]

/** Najniższa cena usługi: „Strzyżenie”, „Trymowanie”, „Wyczesywanie”, „Koty” albo „Szczeniak” */
export const cenaOd = (usluga) => Math.min(...(usluga === 'Koty' ? koty.map((k) => k[1]) : usluga === 'Szczeniak' ? szczeniak.map((s) => s[1]) : rozmiary.flatMap((r) => r.zabiegi.filter((z) => z.nazwa === usluga).flatMap((z) => z.ceny))))
