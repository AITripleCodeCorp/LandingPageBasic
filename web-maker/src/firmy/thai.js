// Thai Organic Tarnów. Zabiegi, ceny, godziny i oceny przepisane z Booksy, stan na 29.12.2026.
// Ceny są regularne, bez promocji, które salon ustawia na Booksy.
export const BOOKSY = 'https://booksy.com/pl-pl/356012_thai-organic-tarnow-masaze-balijskie-tajskie-kobido_spa-i-wellness_10272_tarnow'
export const firma = {
  strona: '/demo-nieoficjalne-ThaiOrganic',
  nazwa: 'Thai Organic Tarnów',
  adres: ['Romanowicza 57/A', '33-100 Tarnów'],
  mapa: 'https://www.google.com/maps/search/?api=1&query=Thai+Organic+Tarn%C3%B3w%2C+Romanowicza+57%2FA',
  godziny: [['Wtorek do czwartku', '10:00–20:00'], ['Piątek do niedzieli', '11:00–21:00']],
  cta: { tekst: 'Umów wizytę na Booksy', krotko: 'Umów wizytę', href: BOOKSY },
  profile: [['Umów wizytę na Booksy', BOOKSY], ['Instagram', 'https://www.instagram.com/thaiorganic.tarnow/'], ['Facebook', 'https://www.facebook.com/thaiorganic.tarnow']],
  uwaga: 'Na miejscu jest parking. Zapłacisz też kartą.',
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona salonu Thai Organic Tarnów. Dane i ceny regularne z Booksy, stan na 29.12.2026. Ilustracje są narysowane, to nie są zdjęcia salonu.',
}
/** sila: 1 delikatny, 2 średni, 3 mocny. Ceny: [minuty, zł] */
export const masaze = [
  { id: 'mango', nazwa: 'Bali Mango', sila: 1, opis: 'Relaksacyjny masaż całego ciała z masłem shea o zapachu mango.', ceny: [[60, 269], [90, 359], [120, 459]] },
  { id: 'baobab', nazwa: 'Afrykański Baobab', sila: 1, opis: 'Antystresowy masaż całego ciała. Delikatny dotyk i balijska technika.', ceny: [[60, 269], [90, 359], [120, 459]] },
  { id: 'balijski', nazwa: 'Balijski klasyczny', sila: 2, opis: 'Całe ciało: akupresura, refleksoterapia, lekkie rozciąganie i aromaterapia.', ceny: [[60, 259], [90, 349], [120, 449]] },
  { id: 'kregoslup', nazwa: 'Zdrowy kręgosłup', sila: 2, opis: 'Plecy, kark, ramiona i głowa. Dla osób z pracą siedzącą.', ceny: [[60, 259]] },
  { id: 'ajurweda', nazwa: 'Ajurweda z kurkumą', sila: 2, opis: 'Umycie stóp, masaż głowy, rozciąganie na sucho i masaż brzucha.', ceny: [[60, 299], [90, 399]] },
  { id: 'tajski', nazwa: 'Klasyczny tajski', sila: 2, opis: 'Bez olejku, w wygodnym ubraniu. Rozciąganie i elementy pasywnej jogi.', ceny: [[60, 259], [90, 349], [120, 449]] },
  { id: 'lomi', nazwa: 'Lomi lomi bambus', sila: 3, opis: 'Hawajski masaż przedramionami. Długie, płynne ruchy jak fale oceanu.', ceny: [[60, 269], [90, 369], [120, 459]] },
  { id: 'tybetanski', nazwa: 'Tybetański przeciwbólowy', sila: 3, opis: 'Mocny nacisk na punkty spustowe i akupresurowe.', ceny: [[60, 269], [90, 369], [120, 459]] },
  { id: 'syberyjski', nazwa: 'Syberyjski sportowy', sila: 3, opis: 'Głębokie warstwy tkanek i partie najbardziej obciążone wysiłkiem.', ceny: [[60, 299], [90, 399], [120, 499]] },
  { id: 'witamina', nazwa: 'Sportowy z witaminą C', sila: 3, opis: 'Energiczne rozcieranie i ugniatanie dla osób aktywnych.', ceny: [[60, 299], [90, 399], [120, 499]] },
]
export const kobido = [
  { id: 'ikigai', nazwa: 'Ikigai', skora: 'Sucha', efekt: 'Nawilżenie', opis: 'Masaż twarzy z kwasem hialuronowym i ceramidami. Dla skóry suchej, odwodnionej i wiotkiej.', ceny: [[60, 289], [90, 389]] },
  { id: 'sakura', nazwa: 'Sakura', skora: 'Dojrzała', efekt: 'Lifting', opis: 'Intensywny masaż liftingujący z kremem z PDRN. Dla skóry, której brakuje jędrności.', ceny: [[60, 319], [90, 429]] },
  { id: 'kaizen', nazwa: 'Kaizen', skora: 'Szara', efekt: 'Antyoksydacja', opis: 'Masaż z resweratrolem i algami. Dla skóry szarej, zmęczonej i narażonej na stres.', ceny: [[60, 269], [90, 369]] },
  { id: 'geisha', nazwa: 'Geisha', skora: 'Bez blasku', efekt: 'Rozświetlenie', opis: 'Masaż z aktywną witaminą C i kurkumą. Dla skóry o nierównym kolorycie.', ceny: [[60, 279], [90, 379]] },
]
export const inne = [
  { id: 'dwoje', nazwa: 'Balijski dla dwojga', opis: 'Wspólny masaż w tym samym czasie.', ceny: [[60, 518], [90, 698], [120, 898]] },
  { id: 'dwojemango', nazwa: 'Bali Mango dla dwojga', opis: 'Relaksacyjny masaż z masłem mango.', ceny: [[60, 538]] },
  { id: 'stopy', nazwa: 'Refleksologia stóp z żeń-szeniem', opis: 'Ucisk receptorów na stopach.', ceny: [[60, 269]] },
  { id: 'kapiel', nazwa: 'Kąpiel w bali', opis: 'Ziołowa albo z kozim mlekiem, solo lub we dwoje.', ceny: [[30, 139]] },
  { id: 'longevity', nazwa: 'Rytuał Longevity', opis: 'Masaż balijski, masaż twarzy i refleksologia stóp.', ceny: [[120, 599]] },
]
