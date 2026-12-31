# Web Maker: strony dla salonów i małych firm

Lista salonów jest pod `/web-maker`. Nie prowadzi do niej żaden link, ale nie ma hasła. Każdy salon ma swój adres
z wyborem wersji wyglądu, bez linków do innych salonów.

| Adres | Salon | Wersje |
| --- | --- | --- |
| `/demo-nieoficjalne-ThaiOrganic` | Thai Organic, Tarnów (prawdziwa firma) | `1-klasyczna`, `2-zajrzyj-do-srodka`, `3-kobido`, `4-uloz-wizyte` |
| `/demo-nieoficjalne-Greentar` | Greentar Ogrody, Koszyce Wielkie (prawdziwa firma) | `1-klasyczna`, `2-przed-i-po`, `3-deska-projektowa`, `4-caly-rok` |
| `/demo-nieoficjalne-Awin` | Awin, Tarnów (prawdziwa firma) | `1-klasyczna`, `2-album-kuchni`, `3-zajrzyj-do-szafek`, `4-dobierz-kuchnie` |
| `/demo-nieoficjalne-Gardens` | Gardens, Dąbrowa Tarnowska (prawdziwa firma) | `1-klasyczna`, `2-realizacje`, `3-przed-i-po`, `4-ogolna` |
| `/demo-nieoficjalne-RemArt` | Rem-Art, Tarnów (prawdziwa firma) | `1-trzy-lazienki`, `2-kafelki`, `3-klasyczna`, `4-duzy-format` |
| `/demo-nieoficjalne-MKOgrody` | M.K Ogrody, Tarnów (prawdziwa firma) | `1-klasyczna`, `2-rosnie`, `3-co-zrobic`, `4-realizacje` |
| `/demo-nieoficjalne-DekarzZachara` | Usługi Dekarskie Michał Zachara, Mokrzyska (prawdziwa firma) | `1-ogolna`, `2-kalenica`, `3-z-gory-na-dol`, `4-ulica` |
| `/demo-nieoficjalne-FilBud` | FilBud, Koszyce Małe (prawdziwa firma) | `1-ogolna`, `2-pod-klucz`, `3-wzornik`, `4-wlacz-swiatlo` |
| `/demo-nieoficjalne-RenowacjaMebliZajac` | Renowacja mebli zabytkowych, Marcin Zając, Tarnów (prawdziwa firma) | `1-ogolna`, `2-politura`, `3-karta-mebla`, `4-wystawa` |
| `/demo-nieoficjalne-Drewalt` | Drewalt, Tarnów (prawdziwa firma) | `1-ogolna`, `2-cien`, `3-lamele`, `4-dookola-domu` |
| `/demo-nieoficjalne-Meblarnia` | Meblarnia, Niedomice (prawdziwa firma) | `1-ogolna`, `2-profil`, `3-amfilada`, `4-na-magnes` |
| `/demo-nieoficjalne-MasazUBialeckiego` | Masaż u Bialeckiego, Tarnów (prawdziwy gabinet) | `1-ogolna`, `2-targowa-9`, `3-na-brzuchu-na-plecach`, `4-film` |
| `/demo-nieoficjalne-JakW7Niebie` | Masaże Jak w 7 Niebie, Tarnów (prawdziwy gabinet) | `1-ogolna`, `2-siedem-nieb`, `3-szklo-i-swiatlo`, `4-voucher` |
| `/demo-nieoficjalne-NataliaRostek` | Fizjoterapia Natalia Rostek, Tarnów (prawdziwa firma) | `1-ogolna`, `2-duzi-i-mali`, `3-pierwsza-wizyta`, `4-gdzie-boli` |
| `/demo-nieoficjalne-FizjoWarsztat` | Fizjo-Warsztat, Tarnów (prawdziwa firma) | `1-ogolna`, `2-warsztat`, `3-od-szyi-w-dol`, `4-lata-nauki` |
| `/demo-nieoficjalne-PieknaIBestia` | Piękna i Bestia, Tarnów (prawdziwa firma) | `1-ogolna`, `2-bez-pospiechu`, `3-kapiel`, `4-futro` |
| `/demo-nieoficjalne-CosSlodkiego` | Coś Słodkiego, Tarnów (prawdziwa firma) | `1-ogolna`, `2-uloz-tort`, `3-kalendarz-slubny`, `4-sto-kilometrow` |
| `/demo-nieoficjalne-LutnictwoGancarek` | Pracownia Lutnicza Justyna Gancarek, Gromnik (prawdziwa firma) | `1-ogolna`, `2-rozebrane-skrzypce`, `3-czas-drewna`, `4-cztery-struny` |
| `/demo-nieoficjalne-KwiatowaAlejka` | Kwiatowa Alejka, Tarnów (prawdziwa firma) | `1-ogolna`, `2-alejka`, `3-od-1974`, `4-co-chcesz-powiedziec` |
| `/demo-nieoficjalne-ZielonySerwis` | Zielony Serwis, Tarnów (prawdziwa firma) | `1-ogolna`, `2-od-szkicu`, `3-zywoplot`, `4-caly-rok` |
| `/demo-nieoficjalne-Listowie` | Listowie (zmyślony gabinet) | `1-ogolna`, `2-prosta`, `3-profesjonalna`, `4-premium-3d` |

## Jak to działa

Vite buduje ten folder do `public/salony` (poza gitem), a `next.config.mjs` ustawia czyste adresy. Na framelsy.com te
adresy nie działają. Komendy uruchamiane w głównym folderze repo:

    npm run build:salons   # jednorazowe zbudowanie, potrzebne przed npm run dev
    npm run dev:salons     # buduje po każdej zmianie, uruchom obok npm run dev
    npm run build          # salony i Next, to samo robi Vercel

Nowy salon: folder z `index.html` i wersjami, nazwa folderu w `SALONS` w `next.config.mjs` i nowy `<li>` w `index.html`.
Linki między stronami są bezwzględne i bez `index.html`, np. `/demo-nieoficjalne-Listowie/2-prosta`.

## 1-ogolna

Ten sam układ u każdego salonu: `src/ogolna.js` i `src/ogolna.css`. W `1-ogolna/main.js` są tylko dane salonu, a kolory
w `<body style>` jego `index.html`. Sekcja opinii pokazuje się tylko wtedy, gdy salon ma `opinie`.
Zdjęcie, karty usług, minuty, ceny, godziny, wstawka i zakres też są opcjonalne: czego firma nie podaje, tego nie ma na
stronie. Zamiast zdjęcia (`img`) można dać rysunek w polu `svg`. Zamiast ceny można dać tekst, np. `od 150 zł`.

## Podział na firmy

- `src/firmy/<firma>.js`: dane jednej firmy (telefon, adres, profile, usługi) dla wszystkich jej wersji
- `src/puls.css`: klasa `.puls` dla przycisków do Booksy i ZnanyLekarz. W tekstach z JS dokłada ją `link()` z `src/firma.js`, w HTML dopisz ją ręcznie
- `src/firma.css`: wspólny reset, przycisk, kontakt, stopka i pasek na telefonie. Jest w `@layer`, więc style wersji zawsze wygrywają
- `src/firma.js`: wypełnia `[data-cta]`, `[data-kontakt]` i `[data-stopka]` danymi firmy, pilnuje twardych spacji
- folder wersji: tylko to, co jest wyjątkowe dla tej wersji

Teksty na stronach firm opierają się na ich publicznych profilach, stan na 29.12.2026. Brakujących danych nie zgadujemy.

## Firmy ze zdjęciami

- `src/wybor.js` i `src/wybor.css`: strona wyboru z opisem, mocną stroną, kolorami i podglądem z komputera i telefonu. Firma podaje dane w `main.js` obok swojego `index.html`
- Miniatury: `public/img/<firma>/podglad-N.webp` (1440x900) i `podglad-N-tel.webp` (390x844)
- `src/strona.js` i `src/strona.css`: nagłówek z menu na telefonie, powiększanie zdjęć (`data-duze="podpis"`), twarde spacje w całym HTML (`typografia()`)
- `autorzy` w danych firmy: podpisy zdjęć na licencjach CC, pokazują się w stopce
- Zdjęcia poglądowe zawsze mają podpis, a sekcja z realizacjami ma tylko zdjęcia firmy

## Masaż u Bialeckiego

- Usługi, ceny, pakiety, opinie, dane gabinetu i opisy zdjęć dla wszystkich wersji: `src/bialecki.js` (przepisane z Booksy 29.12.2026). Opinie tylko z oceną 5/5
- `3-na-brzuchu-na-plecach`: podział masaży na ułożenia jest w `ULOZENIA`, wybór zapisuje się w adresie
- `4-film`: ujęcia i cytaty na starcie są w `UJECIA`
- Liczba opinii i linki do Booksy są też wpisane w `index.html` każdej wersji
- To propozycja dla gabinetu, a nie jego oficjalna strona. Zdjęcia pochodzą z jego profilu na Booksy, więc przed wdrożeniem potrzebna jest zgoda i potwierdzenie praw do zdjęć

## Jak w 7 Niebie

- Zabiegi, ceny i fragmenty opinii: `src/niebo.js` (przepisane z Booksy 29.12.2026)
- Ceny na półce z narzędziami i ceny voucherów są też wpisane w HTML, a wartości vouchera w `4-voucher/main.js`
- Przesuwny pasek opinii, wspólny dla salonów: `src/pasek-opinii.js` i `src/opinie.css`
- Też propozycja, a nie oficjalna strona. Te same zasady co wyżej: zgoda, prawa do zdjęć i zgoda na cytowanie opinii

## Natalia Rostek

- Dane i zakres według części ciała: `src/firmy/rostek.js`
- `3-pierwsza-wizyta`: stany tarczy zegara są w `main.js` w `STANY`. Pełny kolor to czas pewny, kreskowanie to możliwe wydłużenie
- `4-gdzie-boli`: części manekina w SVG mają `data-o` z tym samym `id`, co obszary w `rostek.js`

## Piękna i Bestia

- Dane i cennik według wagi: `src/firmy/piekna.js` (przepisane z Booksy, sprawdzone 30.12.2026). Godziny świąteczne znikają same po 8.01.2027
- Wspólne dla wersji 2–4 (najniższe ceny, pasek na telefonie): `src/firmy/piekna-strona.js`
- `3-kapiel`: piana, para, krople i kłaczki to jedna scena WebGL2 w `kapiel.js`. Teksty kroków są w `SLOWA`, kształt piany między sekcjami w `BRZEGI`. Przy ograniczonym ruchu i bez WebGL zostają zwykłe zdjęcia
- `4-futro`: słowa z futra rysuje `futro.js` (WebGL2) z fontu Titan One. Bez WebGL zostają zwykłe litery

## Renowacja mebli zabytkowych, Marcin Zając

- Dane: `src/firmy/zajac.js`. Zdjęcia mebli są z profilu pracowni, poglądowe (forniry, rzeźba, dłuta, szelak) mają to w podpisie
- `bok-przed` i `bok-po` to ten sam kadr co do słoja, więc nie przycinaj ich osobno
- `2-politura`: zdjęcie obok listy usług zmienia się razem z grupą, bez JS każda grupa ma swoje
- `3-karta-mebla`: miejsca znaczników są w HTML (`--x`, `--y`), linie do opisów liczy `linie()`. Karta na dole składa tylko treść maila, nic nie wysyła
- `4-wystawa`: ramy to klasy `czarna`, `drewno` i `cienka`, a kolor ściany zmienna `--sciana`

## Coś Słodkiego

- Dane: `src/firmy/cos.js`, rysunek tortu: funkcja `tort()` w `src/firmy/cos-tort.js`
- `2-uloz-tort`: kolory i ozdoby są w `KOLORY` i `OZDOBY`, stan w `stan`, niczego nie wysyła
- `3-kalendarz-slubny`: soboty liczy `main.js` z pola `ROK`, wolnych terminów strona nie zna
- `4-sto-kilometrow`: miasta mają prawdziwe współrzędne w `MIASTA`, odległość jest w linii prostej

## Pracownia Lutnicza Justyna Gancarek

- Dane: `src/firmy/gancarek.js`, części skrzypiec: `src/firmy/gancarek-skrzypce.js` (1 jednostka to 1 mm)
- `2-rozebrane-skrzypce`: każda część ma w `style.css` miejsce na stole i w instrumencie (`--x`, `--y`, `--r`, `--s`)
- `3-czas-drewna`: jedna deseczka to jeden miesiąc
- `4-cztery-struny`: dźwięk liczy przeglądarka, nie ma plików audio, gra dopiero po kliknięciu

## Kwiatowa Alejka

- Dane: `src/firmy/alejka.js`, kwiaty, bukiet, kosz, wieniec i wiadro: `src/firmy/alejka-kwiaty.js`
- `2-alejka`: perspektywę liczy `main.js` na canvasie, miejsca tablic są w `TABLICE` (w metrach)
- `3-od-1974`: rok porównania jest w `TERAZ`, nazwy rocznic w `GODY`
- `4-co-chcesz-powiedziec`: słowa, kolory i początek maila są w `SLOWA`, strona niczego sama nie wysyła

## Drewalt

- Dane i sześć rodzajów konstrukcji: `src/firmy/drewalt.js`. Wszystkie zdjęcia są firmowe
- `lamele-zamkniete` i `lamele-otwarte` to ten sam kadr, więc przycinaj je zawsze razem
- `3-lamele`: `lamele()` kroi zdjęcie na poziome pasy. Na starcie warstwa zamknięta to prawdziwe zdjęcie, dalej gładkie deski
- `4-dookola-domu`: przystanki to sekcje z `data-przystanek`, a ich miejsca na planie są w `PLAN`

## Meblarnia

- Dane, kroki i opisy zdjęć (`RZECZY`): `src/firmy/meblarnia.js`. Wszystkie zdjęcia są firmowe, duże są tylko złote drzwi
- `3-amfilada`: zdjęcia drzwi zamkniętych i otwartych są dopasowane w `.gra .otwarte` (przesunięcie i skala). Po zmianie zdjęć trzeba to zmierzyć od nowa
- `4-na-magnes`: przypięte zdjęcia są w `localStorage` pod `meblarnia-tablica`, strona niczego nie wysyła

## Zielony Serwis

- Dane: `src/firmy/zielony.js`, rośliny i ogród w SVG: `src/firmy/zielony-rosliny.js`
- `2-od-szkicu`: szkic i kolorowy ogród to ten sam rysunek `ogrod()`, podpisy ołówkiem są w `main.js`
- `3-zywoplot`: kształty krzewów są w `KSZTALTY`
- `4-caly-rok`: teksty i kolory pór roku są w `PORY`, a rzeczy na planecie w `RZECZY`

## Wersje z animacją

- `src/ruch.js`: pętla animacji. Działa tylko, gdy scenę widać, ma przycisk zatrzymania i nie rusza się przy ograniczonym ruchu w systemie

## Thai Organic

- Zabiegi, ceny i godziny: `src/thai/dane.js`, nagłówek i stopka: `src/thai/wspolne.js`, twarz do kobido: `src/thai/twarz.js`

## Greentar

- Wersje: ogrody, projekty i podpisy w `src/greentar/dane.js`, zdjęcia w `public/img/greentar/foto`
- `4-caly-rok`: miesiące, kolory i zdjęcia pakietów są w `SEZON`

## Awin

- Wersje: kuchnie, kolory frontów i blatów oraz wnętrza szafek w `src/awin/dane.js`. Nazwa zdjęcia to `k<galeria na awin.pl>-<numer>`

## Gardens

- Wspólny szablon jest tu czwarty (`4-ogolna`). Jego dane są w `src/firmy/gardens.js`, a zdjęcia w tym samym folderze co w wersjach 1, 2 i 3
- Wersje 1, 2 i 3: teksty w `src/gardens/dane.js`, albumy w `src/gardens/albumy.js`, galeria, suwak, kontakt i stopka w `src/gardens/wspolne.js`
- Zdjęcia: `public/img/gardens/foto`, nazwa to `<id albumu>-<numer>`. Pary do suwaków kończą się na `-przed` i `-po`
- Formularz niczego nie wysyła

## Rem-Art

- Wersje: realizacje i podpisy w `src/remart/dane.js`
- `2-kafelki`: zdjęcia pod przyciskami są w `GRUPY`, pierwsze w grupie jest największe

## M.K Ogrody

- Wersje: prace, zdjęcia i cytaty z opinii w `src/mk/dane.js`
- `3-co-zrobic`: podpowiedzi do rozmowy są w `PYTANIA`, w kolejności `PRACE`
- Opinie klientów są w `1-klasyczna`, `3-co-zrobic` i `4-realizacje`, zawsze jako mała sekcja przed kontaktem. W `2-rosnie` ich nie ma
- `2-rosnie`: trawa to `trawa.js`, kolory są w `data-kolory`, od najdalszej do najbliższej
- Dane i godziny (`OTWARTE`, w minutach): `src/firmy/mk.js`. Firma nie ma strony, zakres prac pochodzi z opinii klientów, więc trzeba go z nią potwierdzić

## Usługi Dekarskie Michał Zachara

- Dane, usługi i autorzy zdjęć: `src/firmy/zachara.js`
- `2-kalenica`: zdjęcia przy usługach są w `FOTO`
- `3-z-gory-na-dol`: sekcje z `data-czesc` to przystanki paska części dachu, w tej samej kolejności co linki w `.czesci`
- `4-ulica`: domy i teksty spraw są w `SPRAWY`

## FilBud

- Dane: `src/firmy/filbud.js`. Wszystkie zdjęcia pochodzą z profilu firmy na Facebooku, poglądowych nie ma
- `3-wzornik`: próbki, ich kolory i kadry są w `PROBKI`. Wybrana ustawia zmienne `--probka` i `--na-probce` dla całej strony
- `4-wlacz-swiatlo`: `.lampa` nakłada zdjęcie na jego przygaszoną kopię, a `--sx` i `--sy` to miejsce, z którego rozchodzi się światło

## Fizjo-Warsztat

- Dane, zakres i szkolenia: `src/firmy/tryba.js`
- `2-warsztat`: karta składa tekst wiadomości w przeglądarce, niczego nie wysyła
- `3-od-szyi-w-dol`: kręgosłup rysuje `main.js`, krzywizny są w `KRZYWA`
- `4-lata-nauki`: miejsce szkolenia na osi liczy się z pola `od` i `do`

## Listowie

Gabinet, adres i telefon są zmyślone.

| Folder | Wersja | Poziom |
| --- | --- | --- |
| `1-ogolna` | wspólny szablon | taki sam jak u innych |
| `2-prosta` | wizytówka, formularz wiadomości | mid web developer |
| `3-profesjonalna` | rezerwacja terminu, filtr, status otwarcia | senior frontend + UI/UX |
| `4-premium-3d` | rezerwacja + scena Three.js | staff + UI/UX + 3D |

- Zabiegi, ceny, godziny i święta: `src/oferta.js` (wersja 2 ma je wpisane w HTML)
- Kolory płynów i ujęcia kamery: początek `demo-nieoficjalne-Listowie/4-premium-3d/scena.js`
- Autorzy zdjęć i licencje: `ZRODLA.md`

Strony mają `noindex`, żeby demo nie trafiło do Google. U klienta trzeba usunąć tę linię z plików HTML.

Formularze niczego nie wysyłają, a wolne terminy są wymyślone. Przed wdrożeniem u klienta trzeba podłączyć wysyłkę
lub kalendarz, dodać politykę prywatności i podmienić zdjęcia.
