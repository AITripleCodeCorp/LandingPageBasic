import { wybor } from '../src/wybor.js'
import { firma } from '../src/firmy/zajac.js'

wybor({
  strona: firma.strona,
  nazwa: 'Marcin Zając',
  branza: 'Renowacja mebli zabytkowych, Tarnów',
  img: 'zajac',
  profil: ['Profil pracowni na Facebooku', firma.profile[1][1]],
  wersje: [
    { folder: '1-ogolna', nazwa: 'Ogólna', opis: 'Klasyczny układ: usługi, oferta i kontakt po kolei.', mocna: 'Najszybciej znaleźć w niej telefon i zakres prac.', kolory: ['#ffffff', '#f5efe4', '#35211a', '#a65a1f'] },
    { folder: '2-politura', nazwa: 'Politura', opis: 'Elegancka strona pracowni w kolorach drewna i politury, z prawdziwymi meblami w roli głównej.', mocna: 'Wygląda jak katalog dobrego rzemieślnika i budzi zaufanie do kogoś, komu oddaje się rodzinny mebel.', kolory: ['#f5efe4', '#35211a', '#a65a1f', '#6c7458'] },
    { folder: '3-karta-mebla', nazwa: 'Karta mebla', opis: 'Strona jak dokumentacja konserwatorska jednego kompletu: co było zniszczone, co z tym robię i jak wygląda dziś.', mocna: 'Najmocniejszy dowód umiejętności: ten sam mebel przed i po.', kolory: ['#e4e3d6', '#2f3b34', '#b23a2b', '#fbfaf4'] },
    { folder: '4-wystawa', nazwa: 'Wystawa', opis: 'Odnowione meble wiszą na ścianach muzeum, a klient przechodzi z sali do sali.', mocna: 'Zwykła szafka nocna dostaje taką oprawę, jakby była eksponatem.', kolory: ['#1f4037', '#6b2337', '#e8d9b5', '#12100e'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona pracowni Marcina Zająca. Dane i zdjęcia z profilu pracowni na Facebooku i ogłoszenia, stan na 30.12.2026.',
})
