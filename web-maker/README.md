# Web Maker: strony dla salonów

Lista salonów jest pod `/web-maker`. Nie prowadzi do niej żaden link, ale nie ma hasła. Każdy salon ma swój adres
z wyborem wersji wyglądu, bez linków do innych salonów.

| Adres | Salon | Wersje |
| --- | --- | --- |
| `/demo-nieoficjalne-MasazUBialeckiego` | Masaż u Bialeckiego, Tarnów (prawdziwy gabinet) | `1-ogolna`, `2-spokojna-zielen`, `3-cieply-wieczor`, `4-kobalt` |
| `/demo-nieoficjalne-JakW7Niebie` | Masaże Jak w 7 Niebie, Tarnów (prawdziwy gabinet) | `1-ogolna`, `2-siedem-nieb`, `3-szklo-i-swiatlo`, `4-voucher` |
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

## Masaż u Bialeckiego

- Usługi, ceny i pakiety dla wszystkich wersji: `src/bialecki.js` (przepisane z Booksy 29.12.2026)
- Fragmenty opinii do paska: też `src/bialecki.js`, tylko z oceną 5/5
- Liczba opinii, godziny i linki są wpisane w `index.html` każdej wersji
- To propozycja dla gabinetu, a nie jego oficjalna strona. Zdjęcia pochodzą z jego profilu na Booksy, więc przed wdrożeniem potrzebna jest zgoda i potwierdzenie praw do zdjęć

## Jak w 7 Niebie

- Zabiegi, ceny i fragmenty opinii: `src/niebo.js` (przepisane z Booksy 29.12.2026)
- Ceny na półce z narzędziami i ceny voucherów są też wpisane w HTML, a wartości vouchera w `4-voucher/main.js`
- Przesuwny pasek opinii, wspólny dla salonów: `src/pasek-opinii.js` i `src/opinie.css`
- Też propozycja, a nie oficjalna strona. Te same zasady co wyżej: zgoda, prawa do zdjęć i zgoda na cytowanie opinii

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
