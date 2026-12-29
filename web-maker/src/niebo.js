// Oferta Masaży Jak w 7 Niebie, wspólna dla wszystkich wersji strony.
// Źródło: profil na Booksy, stan na 29.12.2026. ceny: [minuty, złotówki]
const bezSierot = (t) => t.replace(/(^| )([aiouwz]) /gi, '$1$2\u00a0')
const u = (nazwa, ...ceny) => ({ nazwa: bezSierot(nazwa), ceny })

export const nieba = [
  { nr: 7, id: 'cialo', nazwa: 'Całe ciało', uslugi: [
    u('Masaż klasyczny', [60, 150], [90, 200], [120, 250]),
    u('Masaż relaksacyjny', [60, 150], [90, 200]),
    u('Masaż sportowy', [60, 150], [90, 200]),
    u('Masaż pałeczkami bambusowymi', [60, 160], [90, 220]),
    u('Kinesiotaping, jeden odcinek ciała', [15, 30]),
  ] },
  { nr: 6, id: 'twarz', nazwa: 'Twarz', uslugi: [
    u('Japoński masaż Kobido', [60, 150]),
    u('Kobido z indyjskim masażem głowy', [75, 180]),
    u('Kobido z drenażem limfatycznym nóg', [60, 180]),
    u('Kobido i kinesiotaping', [90, 200]),
    u('Pałeczki Oshin Bian, twarz i dekolt', [60, 150]),
    u('Endosfera twarzy', [30, 80]),
    u('Endosfera twarzy i maska algowa', [60, 150]),
    u('Kinesiotaping twarzy', [30, 70]),
  ] },
  { nr: 5, id: 'glowa', nazwa: 'Głowa, kark i ręce', uslugi: [
    u('Masaż głowy i górnego odcinka kręgosłupa', [60, 150]),
    u('Masaż dłoni, przedramion i ramion', [60, 150]),
  ] },
  { nr: 4, id: 'cieplo', nazwa: 'Ciepło i światło', uslugi: [
    u('Masaż gorącymi kamieniami', [60, 160], [90, 220]),
    u('Lampa mineralna na podczerwień, 3 obszary', [60, 150]),
    u('Lampa mineralna na podczerwień, 5 obszarów', [90, 200]),
  ] },
  { nr: 3, id: 'banki', nazwa: 'Bańki', uslugi: [
    u('Masaż bańką chińską', [60, 150]),
    u('Masaż z bańkami próżniowymi', [60, 160]),
    u('Masaż z bańkami ogniowymi', [60, 150]),
    u('Same bańki ogniowe', [30, 70]),
  ] },
  { nr: 2, id: 'stopy', nazwa: 'Stopy i nogi', uslugi: [
    u('Masaż stóp', [60, 150]),
    u('Refleksologia stóp', [60, 150]),
    u('Refleksologia stóp z bańką', [70, 160]),
    u('Refleksologia stóp i dłoni', [90, 200]),
    u('Masaż nóg', [60, 150]),
  ] },
  { nr: 1, id: 'lekkosc', nazwa: 'Drenaż i endosfera', uslugi: [
    u('Endosfera: nogi, pośladki, brzuch i boczki', [60, 150]),
    u('Drenaż limfatyczny nóg', [40, 70]),
    u('Drenaż limfatyczny tułowia', [20, 60]),
    u('Drenaż limfatyczny nóg i tułowia', [60, 120]),
    u('Masaż nóg z drenażem limfatycznym', [90, 200]),
  ] },
].map((n) => ({ ...n, nazwa: bezSierot(n.nazwa) }))

// Poza siedmioma grupami. Celowo bez obietnic zdrowotnych z opisu na Booksy.
export const dodatkowo = u('Biorezonans, analiza NLS', [90, 300])

// Krótkie fragmenty opinii, pełne są na Booksy
export const opinie = [
  ['Oliwia', 'masaż sportowy', 'grudzień 2026', 'czuję się 10 lat młodziej'],
  ['Agata', 'refleksologia stóp', 'październik 2026', 'Stópki będą wam wdzięczne'],
  ['Kinga', 'masaż klasyczny', 'kwiecień 2026', 'Następna wizyta już umówiona!'],
  ['Regina', 'masaż Kobido', 'czerwiec 2026', 'przy cichej muzyce i sympatycznej rozmowie'],
  ['Aneta', 'pałeczki bambusowe', 'lipiec 2025', 'Zaskakująco relaksujący masaż'],
  ['Karolina', 'masaż sportowy', 'maj 2026', 'Intensywność dokładnie taka, jakiej oczekiwałam'],
  ['Magdalena', 'masaż stóp', 'październik 2025', 'Dawno nie czułam takiego odprężenia!'],
  ['Beata', 'masaż głowy', 'listopad 2026', 'Profesjonalnie, jak zawsze'],
  ['Edyta', 'masaż Kobido', 'czerwiec 2025', 'po pierwszym razie jestem zachwycona'],
  ['Ola', 'masaż klasyczny', 'sierpień 2025', 'różnorodny, dostosowany do moich potrzeb'],
  ['Dominika', 'masaż relaksacyjny', 'kwiecień 2026', 'z pełnym poszanowaniem komfortu klienta'],
  ['Julia', 'masaż klasyczny', 'czerwiec 2025', 'wyszłam rozluźniona i zrelaksowana'],
  ['Monika', 'masaż klasyczny', 'lipiec 2025', 'dbałość o komfort, dobre wyczucie'],
  ['Maciej', 'masaż sportowy', 'kwiecień 2025', 'Świetny masaż'],
].map(([imie, zabieg, kiedy, tekst]) => ({ imie, zabieg, kiedy, tekst: (/^\p{Ll}/u.test(tekst) ? '…' : '') + bezSierot(tekst) }))
