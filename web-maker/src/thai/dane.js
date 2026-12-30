// Thai Organic Tarnów. Zabiegi, ceny i godziny z Booksy, telefon, mail i wnętrza z thaiorganic.pl. Stan na 30.12.2026.
// Ceny są regularne, bez promocji ustawianych na Booksy. Opisy są skrócone i napisane własnymi słowami.
export const BOOKSY = 'https://booksy.com/pl-pl/356012_thai-organic-tarnow-masaze-balijskie-tajskie-kobido_spa-i-wellness_10272_tarnow'
export const TEL = '794 777 077', TEL_HREF = 'tel:+48794777077', MAIL = 'kontakt@centrumspatarnow.pl'
export const VOUCHER = 'https://sklep.orientmassage.pl/'
export const MAPA = 'https://www.google.com/maps/search/?api=1&query=Thai+Organic+Tarn%C3%B3w%2C+Romanowicza+57A'
export const GODZINY = [['Poniedziałek', 'zamknięte'], ['Wtorek do czwartku', '10:00–20:00'], ['Piątek do niedzieli', '11:00–21:00']]

/** ceny: [minuty, zł], sila: 1 delikatny, 2 średni, 3 mocny, foto: public/img/thai/foto */
export const ZABIEGI = [
  { id: 'balijski', g: 'cialo', nazwa: 'Balijski klasyczny', foto: 'balijski', sila: 2, krotko: 'Najlepszy na pierwszy raz', opis: 'Masaż całego ciała z olejkiem migdałowym: akupresura, stopy i dłonie, lekkie rozciąganie, a na koniec głowa.', ceny: [[60, 259], [90, 349], [120, 449]] },
  { id: 'mango', g: 'cialo', nazwa: 'Bali Mango', foto: 'mango', sila: 1, krotko: 'Na natłok myśli', opis: 'Spokojny masaż całego ciała z masłem shea i mango, które zmiękcza skórę.', ceny: [[60, 269], [90, 359], [120, 459]] },
  { id: 'baobab', g: 'cialo', nazwa: 'Afrykański Baobab', foto: 'baobab', sila: 1, krotko: 'Delikatny, na stres', opis: 'Łagodny dotyk i balijska technika. Masło shea z baobabem odżywia zmęczoną skórę.', ceny: [[60, 269], [90, 359], [120, 459]] },
  { id: 'olej', g: 'cialo', nazwa: 'Masaż gorącym olejem', foto: 'olej', sila: 1, krotko: 'Oferta jesienna', opis: 'Ciepły, pachnący olej i powolne ruchy, które rozgrzewają i rozluźniają mięśnie.', ceny: [[60, 279], [90, 369]] },
  { id: 'ajurweda', g: 'cialo', nazwa: 'Ajurweda z kurkumą', foto: 'ajurweda', sila: 2, krotko: 'Masaż w pozycji na boku', opis: 'Zaczyna się od umycia stóp i masażu głowy. Potem rozciąganie na sucho i długie ruchy z kremem z kurkumą.', ceny: [[60, 299], [90, 399]] },
  { id: 'cbd', g: 'cialo', nazwa: 'Chillout CBD', foto: 'odpoczynek', sila: 1, krotko: 'Kojący, z olejem konopnym', opis: 'Relaksacyjny masaż całego ciała masłem z CBD i shea.', ceny: [[60, 319], [90, 419], [120, 529]] },
  { id: 'kregoslup', g: 'moc', nazwa: 'Zdrowy kręgosłup', foto: 'ramiona', sila: 2, krotko: 'Po pracy przy biurku', opis: 'Tylko plecy, kark, ramiona i głowa. Z żelem na bazie ziół tybetańskich.', ceny: [[60, 259]] },
  { id: 'lomi', g: 'moc', nazwa: 'Lomi lomi bambus', foto: 'przedramie', sila: 3, krotko: 'Masaż przedramionami', opis: 'Hawajska technika: długie, głębokie i rytmiczne ruchy jak fale. Z masłem shea i bambusem.', ceny: [[60, 269], [90, 369], [120, 459]] },
  { id: 'tybetanski', g: 'moc', nazwa: 'Tybetański przeciwbólowy', foto: 'lokiec', sila: 3, krotko: 'Na głębokie napięcia', opis: 'Mocny nacisk na punkty spustowe i akupresurowe. Całe ciało albo wybrane miejsca.', ceny: [[60, 269], [90, 369], [120, 459]] },
  { id: 'tajski', g: 'moc', nazwa: 'Klasyczny tajski', foto: 'dlon', sila: 3, krotko: 'Bez olejku, w ubraniu', opis: 'Rozciąganie i elementy pasywnej jogi, w wygodnym stroju z salonu.', ceny: [[60, 259], [90, 349], [120, 449]] },
  { id: 'syberyjski', g: 'moc', nazwa: 'Syberyjski sportowy', foto: 'p-zen', sila: 3, krotko: 'Z żeń-szeniem', opis: 'Praca na głębokich warstwach mięśni, tam gdzie wysiłek obciąża najbardziej.', ceny: [[60, 299], [90, 399], [120, 499]] },
  { id: 'witamina', g: 'moc', nazwa: 'Sportowy z witaminą C', foto: 'plecy', sila: 3, krotko: 'Dla aktywnych', opis: 'Energiczne rozcieranie i ugniatanie z kremem z aceroli. Przed wysiłkiem albo po nim.', ceny: [[60, 299], [90, 399], [120, 499]] },
  { id: 'peelingtwarzy', g: 'twarz', nazwa: 'Kobido z peelingiem', foto: 'kobido-kosmetyki', krotko: 'Sześć etapów', opis: 'Oczyszczenie, rozciąganie na sucho, masaż twarzy i na koniec peeling z owsem.', ceny: [[90, 349]] },
  { id: 'dwoje', g: 'dwoje', nazwa: 'Balijski dla dwojga', foto: 'bala', sila: 2, krotko: 'Wspólnie, w tym samym czasie', opis: 'Klasyczny masaż balijski dla dwóch osób. Cena za parę.', ceny: [[60, 518], [90, 698], [120, 898]] },
  { id: 'dwojemango', g: 'dwoje', nazwa: 'Bali Mango dla dwojga', foto: 'mango', sila: 1, krotko: 'Spokojny wieczór', opis: 'Relaksacyjny masaż z masłem mango dla dwóch osób. Cena za parę.', ceny: [[60, 538]] },
  { id: 'kapiel', g: 'dwoje', nazwa: 'Kąpiel w bali', foto: 'bala-kadr', krotko: 'Samemu albo we dwoje', opis: 'Drewniana wanna z hydromasażem. Do wyboru zioła, kozie mleko z kwiatami albo kozie mleko z mango.', ceny: [[30, 139]] },
  { id: 'longevity', g: 'rytual', nazwa: 'Rytuał Longevity', foto: 'kurkuma', krotko: 'Trzy masaże w dwie godziny', opis: '60 minut masażu balijskiego, 30 minut masażu twarzy z kolagenem i 30 minut refleksologii stóp.', ceny: [[120, 599]] },
  { id: 'stopy', g: 'rytual', nazwa: 'Refleksologia stóp', foto: 'stopa', krotko: 'Z żeń-szeniem', opis: 'Ucisk punktów na stopach dłońmi i drewnianym patyczkiem.', ceny: [[60, 269]] },
  { id: 'acerola', g: 'rytual', nazwa: 'Acerola kolumbijska', foto: 'p-acerola', krotko: 'Witamina C dla skóry', opis: 'Zabieg na całe ciało kremem z aceroli, dla skóry z przebarwieniami.', ceny: [[60, 299], [90, 399], [120, 499]] },
  { id: 'slim', g: 'rytual', nazwa: 'Slim z kofeiną', foto: 'p-kofeina', krotko: 'Masaż antycellulitowy', opis: 'Dynamiczny masaż z oklepywaniem, bańkami i pałeczkami bambusowymi.', ceny: [[60, 299], [90, 399], [120, 499]] },
  { id: 'argan', g: 'rytual', nazwa: 'Argan & Gold', foto: 'p-argan', krotko: 'Olej arganowy i złoto', opis: 'Pielęgnacyjny masaż masłem z olejem arganowym, awokado i drobinkami złota.', ceny: [[60, 299], [90, 399], [120, 499]] },
  { id: 'antiaging', g: 'rytual', nazwa: 'Anti-Aging', foto: 'p-antiaging', krotko: 'Dla skóry bez jędrności', opis: 'Masaż całego ciała kremem z komórkami macierzystymi i witaminą C.', ceny: [[60, 429], [90, 599]] },
]
export const GRUPY = [['cialo', 'Na odprężenie'], ['moc', 'Na ból i po sporcie'], ['dwoje', 'Dla dwojga i kąpiele'], ['rytual', 'Rytuały i skóra']]
/** wizyty: ile masaży w serii podaje salon, zanim widać pełny efekt */
export const KOBIDO = [
  { id: 'ikigai', nazwa: 'Ikigai', foto: 'k-ikigai', skora: 'Sucha', efekt: 'Nawilżenie', opis: 'Dla skóry suchej, odwodnionej i wiotkiej, która potrzebuje ukojenia.', skladniki: ['Kwas hialuronowy', 'Ceramidy'], daje: ['Mocno nawilża i napina skórę', 'Odbudowuje jej barierę ochronną', 'Ogranicza utratę wody'], sens: 'Nazwa pochodzi od japońskiego szukania sensu w codzienności.', wizyty: [7, 9], ceny: [[60, 289], [90, 389]] },
  { id: 'sakura', nazwa: 'Sakura', foto: 'k-sakura', skora: 'Dojrzała', efekt: 'Lifting', opis: 'Intensywny masaż liftingujący dla skóry, której brakuje jędrności.', skladniki: ['PDRN', 'Komórki macierzyste'], daje: ['Zmniejsza widoczność zmarszczek', 'Pobudza produkcję kolagenu i elastyny', 'Poprawia jędrność'], sens: 'Sakura to kwiat wiśni, japoński znak odnowy.', wizyty: [10, 12], ceny: [[60, 319], [90, 429]] },
  { id: 'kaizen', nazwa: 'Kaizen', foto: 'k-kaizen', skora: 'Szara i zmęczona', efekt: 'Świeżość', opis: 'Dla skóry szarej, zmęczonej i narażonej na stres.', skladniki: ['Resweratrol', 'Algi'], daje: ['Chroni przed stresem oksydacyjnym', 'Poprawia mikrokrążenie', 'Wyrównuje koloryt'], sens: 'Kaizen to dążenie do doskonałości małymi krokami.', wizyty: [6, 8], ceny: [[60, 269], [90, 369]] },
  { id: 'geisha', nazwa: 'Geisha', foto: 'k-geisha', skora: 'Bez blasku', efekt: 'Rozświetlenie', opis: 'Dla skóry bez blasku i o nierównym kolorycie.', skladniki: ['Witamina C', 'Kurkuma'], daje: ['Wyrównuje koloryt', 'Rozjaśnia skórę', 'Dodaje naturalnego blasku'], sens: 'Inspiracją jest elegancja japońskich gejsz.', wizyty: [8, 10], ceny: [[60, 279], [90, 379]] },
]
/** Galeria: [plik, podpis, dział] */
export const ZDJECIA = [
  ['salon-recepcja', 'Recepcja z mapą z mchu', 'salon'], ['przedramie', 'Lomi lomi, masaż przedramionami', 'cialo'], ['twarz-pion', 'Masaż twarzy', 'twarz'], ['salon-pijalnia', 'Pijalnia ziół i herbat', 'salon'],
  ['stopa-pion', 'Refleksologia stóp', 'cialo'], ['bala', 'Pokój z drewnianą balą', 'salon'], ['k-sakura', 'Kobido Sakura', 'twarz'], ['terapeutki', 'Terapeutki z kosmetykami', 'cialo'],
  ['salon-herbata', 'Miejsce na herbatę po masażu', 'salon'], ['lokiec-pion', 'Mocny masaż pleców', 'cialo'], ['k-ikigai', 'Kobido Ikigai', 'twarz'], ['balijski', 'Masaż balijski', 'cialo'],
  ['salon-lustro', 'Łazienka', 'salon'], ['ramiona-pion', 'Masaż karku i ramion', 'cialo'], ['skronie', 'Masaż głowy i skroni', 'twarz'], ['olej', 'Masaż gorącym olejem', 'cialo'],
  ['salon-rosliny', 'Zieleń przy oknie', 'salon'], ['k-geisha', 'Kobido Geisha', 'twarz'], ['odpoczynek', 'Masaż dłoni', 'cialo'], ['kurkuma', 'Krem i peeling z kurkumą', 'cialo'],
  ['k-kaizen', 'Kobido Kaizen', 'twarz'], ['baobab', 'Masaż karku', 'cialo'], ['kobido-kosmetyki', 'Kosmetyki do kobido', 'twarz'], ['dlon-pion', 'Rozciąganie dłoni', 'cialo'],
]
export const ZESPOL = [['z-deisy', 'Deisy'], ['z-carolina', 'Carolina'], ['z-ria', 'Ria']]
