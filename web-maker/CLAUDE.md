# Web Maker

Cel: szukamy jednoosobowych i małych firm bez strony albo ze starą stroną, robimy im gotowe demo i sprzedajemy je jako ich nową stronę.

- Salon = folder `demo-nieoficjalne-NazwaSalonu` (to też jego adres). Dopisz go do `SALONS` w `../next.config.mjs` i do listy w `index.html`.
- Każdy salon ma 4 wersje w podfolderach:
  - `1-ogolna`: wspólny szablon `src/ogolna.js`, ten sam układ u wszystkich. Zmieniasz tylko dane, kolory i zdjęcia. Wyjątki: w Gardens to `4-ogolna`, a Thai Organic, Greentar, Awin i M.K Ogrody mają zamiast niej własną `1-klasyczna`, a Rem-Art `3-klasyczna`.
  - `2-`, `3-`, `4-`: trzy różne podejścia, każde wymyślone pod ten konkretny salon lub usługodawcę.
- `index.html` salonu to wybór wersji. Bez linków do `/web-maker` i innych salonów.
- Tylko prawdziwe dane salonu, `noindex` i dopisek w stopce, że to propozycja.
- Opisy zawsze w pierwszej osobie, jakby pisał je właściciel: „Jestem magistrem fizjoterapii”, a nie „Ona jest” czy „Gabinet mgr X”. Zespół pisze „robimy”. Menu: „O mnie” / „O nas”.
- Przyciski do Booksy i ZnanyLekarz delikatnie pulsują (wspólna klasa `.puls`), bez ruchu przy `prefers-reduced-motion`.
