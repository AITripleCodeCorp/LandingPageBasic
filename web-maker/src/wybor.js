// Strona wyboru wersji ze zdjęciami: nazwa, opis, mocna strona, kolory i podgląd z komputera i telefonu.
// Firma podaje tylko dane, miniatury to img/<img>/podglad-N.webp i podglad-N-tel.webp.
import './wybor.css'
import { bezSierot } from './firma.js'

const LICZBY = ['', 'Jedna propozycja', 'Dwie propozycje', 'Trzy propozycje', 'Cztery propozycje']

export function wybor({ strona, nazwa, branza, img, profil, wersje, stopka }) {
  const mini = (n) => `${import.meta.env.BASE_URL}img/${img}/podglad-${n}.webp`
  document.body.innerHTML = `
  <a class="skip" href="#propozycje">Przejdź do propozycji</a>
  <header>
    <p>${bezSierot(branza)}</p>
    <h1>${bezSierot(nazwa)}</h1>
    <div><p>${LICZBY[wersje.length]} wyglądu strony. Wszędzie są te same usługi i&nbsp;dane, a&nbsp;każda działa na komputerze i&nbsp;telefonie.</p>
    ${profil ? `<a${/booksy\.com|znanylekarz\.pl/.test(profil[1]) ? ' class="otworz puls"' : ''} href="${profil[1]}" target="_blank" rel="noopener">${bezSierot(profil[0])}</a>` : ''}</div>
  </header>
  <main id="propozycje"><ol>${wersje.map((w, i) => {
    const adres = `${strona}/${w.folder}`, lazy = i ? ' loading="lazy"' : ' fetchpriority="high"'
    return `
    <li>
      <div class="opis">
        <p class="nr">Propozycja ${i + 1}</p>
        <h2 id="w${i}">${bezSierot(w.nazwa)}</h2>
        <p class="zdanie">${bezSierot(w.opis)}</p>
        <dl><dt>Mocna strona</dt><dd>${bezSierot(w.mocna)}</dd></dl>
        <ul class="kolory" aria-label="Kolory">${w.kolory.map((k) => `<li style="background:${k}"><span>${k}</span></li>`).join('')}</ul>
        <a class="otworz" href="${adres}" aria-describedby="w${i}">Otwórz propozycję</a>
      </div>
      <a class="ekrany" href="${adres}" tabindex="-1" aria-hidden="true">
        <img class="komputer" src="${mini(i + 1)}" alt="" width="1440" height="900"${lazy}>
        <img class="telefon" src="${mini(`${i + 1}-tel`)}" alt="" width="390" height="844"${lazy}>
      </a>
    </li>`
  }).join('')}</ol></main>
  <footer><p>${bezSierot(stopka)}</p></footer>`
}
