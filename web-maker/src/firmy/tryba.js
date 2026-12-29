// Fizjo-Warsztat, Dominika Tryba-Doroż, Tarnów. Dane z publicznych profili, stan na 29.12.2026.
import { mapa } from '../firma.js'

export const znanyLekarz = 'https://www.znanylekarz.pl/dominika-tryba-doroz/fizjoterapeuta/tarnow'
const facebook = 'https://www.facebook.com/fizjowarsztat/'

export const firma = {
  strona: '/demo-nieoficjalne-FizjoWarsztat',
  nazwa: 'Fizjo-Warsztat',
  adres: ['Boya-Żeleńskiego 4A', '33-100 Tarnów'],
  mapa: mapa('Boya-Żeleńskiego 4A, 33-100 Tarnów'),
  cta: { tekst: 'Napisz na Facebooku', krotko: 'Napisz', href: facebook },
  profile: [['Facebook', facebook], ['ZnanyLekarz', znanyLekarz]],
  uwaga: 'Przyjmuję prywatnie. Rezerwacji online nie mam, o termin zapytaj w wiadomości.',
  stopka: 'Propozycja wyglądu strony, nie oficjalna strona gabinetu Fizjo-Warsztat. Ceny i dane z publicznych profili, stan na 29.12.2026.',
}

export const uslugi = [['Konsultacja fizjoterapeutyczna', 150], ['Fizjoterapia', 150], ['Terapia manualna', 150], ['Wizyta domowa', 200]]
export const techniki = ['Terapia manualna', 'Masaż bańką chińską', 'Masaż rozluźniający', 'Ćwiczenia wzmacniające i stabilizujące']

export const obszary = [
  { id: 'szyja', nazwa: 'Szyja', kregi: 'C1–C7', lista: ['ból szyi', 'smartfonowa szyja i inne zespoły posturalne', 'napięciowy ból głowy', 'rwa barkowa'] },
  { id: 'plecy', nazwa: 'Plecy i barki', kregi: 'Th1–Th12', lista: ['bóle kręgosłupa', 'wady postawy', 'ból barku'] },
  { id: 'ledzwie', nazwa: 'Lędźwie', kregi: 'L1–L5', lista: ['dyskopatia', 'rwa kulszowa'] },
  { id: 'krzyz', nazwa: 'Biodra i kolana', kregi: 'Kość krzyżowa i guziczna', lista: ['ból biodra', 'ból kolana'] },
  { id: 'dalej', nazwa: 'Ręce, stawy, mięśnie', kregi: 'Dalej od kręgosłupa', lista: ['łokieć tenisisty i golfisty', 'zespół cieśni nadgarstka', 'bóle stawów obwodowych i mięśni', 'urazy stawów i mięśni'] },
]

/** Szkolenia: od, do (rok + miesiąc/12), data do pokazania, temat, organizator */
const m = (rok, miesiac) => rok + (miesiac - 1) / 12
export const szkolenia = [
  { od: m(2015, 11), data: '11/2015', temat: 'Masaż tkanek głębokich', gdzie: 'WSEiT Poznań' },
  { od: m(2016, 4), data: '04/2016', temat: 'Stabilizacja centralna', gdzie: 'OpenMedis' },
  { od: m(2017, 2), do: m(2017, 7), data: '02–06/2017', temat: 'Badanie i leczenie zaburzeń napięcia mięśniowego' },
  { od: m(2017, 9), data: '09/2017', temat: 'Fizjoterapia w geriatrii', gdzie: 'Nowa Rehabilitacja' },
  { od: m(2017, 10), data: '10/2017', temat: 'Terapia narzędziowa tkanek miękkich', gdzie: 'Projekt masaż' },
  { od: m(2018, 3), data: '03/2018', temat: 'Odcinek lędźwiowy i kończyna dolna', gdzie: 'MEDCOACH' },
  { od: m(2018, 9), data: '09/2018', temat: 'Osteopatyczna diagnostyka i terapia bólów głowy', gdzie: 'MEDCOACH' },
  { od: m(2019, 1), do: m(2022, 1), data: '2019–2021', temat: 'Terapia manualna według standardów IFOMPT, 10 modułów', gdzie: 'OpenMedis' },
  { od: m(2019, 4), data: '04/2019', temat: 'Fizjoterapia sportowca w fazie ostrej', gdzie: 'MEDCOACH' },
  { od: m(2023, 2), data: '02/2023', temat: 'Autonomiczny układ nerwowy', gdzie: 'Dr Ciechomski szkolenia' },
]
