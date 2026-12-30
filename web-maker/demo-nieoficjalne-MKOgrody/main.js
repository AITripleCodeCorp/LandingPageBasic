import { wybor } from '../src/wybor.js'
import { firma } from '../src/firmy/mk.js'

wybor({
  strona: firma.strona,
  nazwa: 'M.K Ogrody',
  branza: 'Zakładanie i pielęgnacja ogrodów, Tarnów',
  img: 'mk',
  profil: ['Profil w Google', 'https://www.google.com/maps/search/?api=1&query=Firma+ogrodnicza+M.K+ogrody+Tarn%C3%B3w'],
  wersje: [
    { folder: '1-klasyczna', nazwa: 'Klasyczna', opis: 'Duże zdjęcie, zakres prac, galeria i opinie klientów.', mocna: 'Zwykły, czytelny układ dla kogoś, kto szuka ogrodnika na szybko.', kolory: ['#ffffff', '#eef3df', '#a63a17', '#1f2413'] },
    { folder: '2-od-ziemi-do-trawy', nazwa: 'Od ziemi do trawy', opis: 'Pięć etapów na cały ekran: ziemia, taczka, sadzenie, kora i trawa.', mocna: 'Widać, że firma robi całość sama, od koparki po koszenie.', kolory: ['#7d6248', '#a5714a', '#9c3f22', '#b9d84a', '#f4f3ee'] },
    { folder: '3-piec-na-piec', nazwa: 'Pięć na pięć', opis: 'Wielka ocena 5,0 na start, a dalej słowa klientów obok zdjęć.', mocna: 'Opinie to największy atut firmy i tu widać je od razu.', kolory: ['#174a35', '#ffb4c6', '#ffffff', '#3b0a19'] },
    { folder: '4-napisz-smsa', nazwa: 'Napisz SMS-a', opis: 'Klient klika zdjęcia prac, a strona układa gotowego SMS-a do firmy.', mocna: 'Najkrótsza droga od wejścia na stronę do wiadomości.', kolory: ['#d8ec7c', '#1a2410', '#1f6fe0', '#1f4d2b'] },
  ],
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona firmy M.K Ogrody. Zdjęcia, opinie i godziny z Map Google, stan na 30.12.2026.',
})
