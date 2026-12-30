// Znaczniki zdjęć firmy z wymiarami z src/<firma>/wymiary.json, żeby strona nie skakała przy ładowaniu.
import { obraz } from './strona.js'

export const zdjecia = (katalog, wymiary) => {
  const src = (n) => obraz(`${katalog}/${n}.webp`)
  const img = (n, alt = '', dod = 'loading="lazy"') => `<img src="${src(n)}" alt="${alt}" width="${wymiary[n][0]}" height="${wymiary[n][1]}" decoding="async" ${dod}>`
  /** Zdjęcie, które po kliknięciu otwiera się na cały ekran (powieksz() ze strona.js) */
  const duze = (n, podpis, klasa = '') => `<button type="button" data-duze="${podpis}"${klasa && ` class="${klasa}"`}>${img(n, podpis)}</button>`
  return { src, img, duze }
}
