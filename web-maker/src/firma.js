// Wspólne dla wszystkich firm: polska typografia, linki, przyciski, kontakt, pasek na telefonie i stopka.
// Dane firmy są w src/firmy/<firma>.js, a wygląd wspólnych części w firma.css.

/** Twarde spacje po jednoliterowych słowach i przed jednostkami, nazwy z łącznikiem (Boya-Żeleńskiego) w jednym wierszu */
export const bezSierot = (t) => t.replace(/(^|[ (])([aiouwz]) /gi, '$1$2\u00a0').replace(/-(?=[A-ZŁŚŻ][a-ząćęłńóśźż])/g, '-\u2060').replace(/(\d) (?=min|zł|kg|km|lat|opinii)/g, '$1\u00a0').replace(/\b(\d{3}) (\d{3}) (\d{3})\b/g, '$1\u00a0$2\u00a0$3').replace(/\d+:\d\d–\d+:\d\d/g, '<span class="razem">$&</span>')

// Booksy i ZnanyLekarz to zawsze pulsujący przycisk (puls.css)
const REZERWACJA = /booksy\.com|znanylekarz\.pl/
export const link = (t, href, k = '') => {
  const klasa = REZERWACJA.test(href) ? `${k.includes('btn') ? k : `${k} btn`.trim()} puls` : k
  return `<a${klasa && ` class="${klasa}"`} href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`
}
export const mapa = (adres) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adres)}`

/** Autorzy zdjęć na licencjach, które wymagają podpisu: [co widać, autor, adres zdjęcia, licencja, adres licencji] */
export const autorzy = (lista) => `Autorzy zdjęć poglądowych: ${lista.map(([co, kto, adres, lic, licAdres]) => `${co}, <a href="${adres}" target="_blank" rel="noopener">${kto}</a>, <a href="${licAdres}" target="_blank" rel="noopener">${lic.replace(/ /g, '\u00a0').replace('-', '\u2060-\u2060')}</a>`).join('; ')}. Zmieniono kadr i\u00a0format.`

/**
 * Wypełnia puste miejsca w HTML wersji 2, 3 i 4:
 * [data-cta] przycisk, [data-kontakt] adres, telefon i profile, [data-stopka] dopisek o propozycji.
 * Pola, których firma nie ma (telefon, godziny, adres), po prostu się nie pokazują.
 * pasek: false pomija przycisk na dole ekranu telefonu, gdy numer jest już w nagłówku.
 */
export function wspolne(f, { pasek = true } = {}) {
  const wstaw = (gdzie, html) => document.querySelectorAll(gdzie).forEach((el) => { el.innerHTML = html(el) })
  wstaw('[data-cta]', (el) => link(el.dataset.cta === 'krotko' ? f.cta.krotko : f.cta.tekst, f.cta.href, 'btn'))
  const rezerwacja = f.profile.filter(([, h]) => REZERWACJA.test(h))
  wstaw('[data-kontakt]', () => `
    ${f.telefon ? link(f.telefon, `tel:+48${f.telefon.replace(/\s/g, '')}`, 'k-telefon') : ''}
    ${f.adres ? `<address>${f.adres.join('<br>')}</address>` : ''}
    ${f.godziny ? `<dl class="k-godziny">${f.godziny.map(([d, g]) => `<div><dt>${d}</dt><dd>${g}</dd></div>`).join('')}</dl>` : ''}
    ${f.uwaga ? `<p class="k-uwaga">${bezSierot(f.uwaga)}</p>` : ''}
    ${rezerwacja.length ? `<p class="k-przyciski">${rezerwacja.map(([t, h]) => link(t, h)).join('')}</p>` : ''}
    <ul class="k-linki">${[...(f.mapa ? [['Pokaż na mapie', f.mapa]] : []), ...f.profile.filter((p) => !rezerwacja.includes(p))].map(([t, h]) => `<li>${link(t, h)}</li>`).join('')}</ul>`)
  wstaw('[data-stopka]', () => `<p>${bezSierot(f.stopka)}</p><a href="${f.strona}">Porównaj wersje strony</a>${f.autorzy ? `<p class="autorzy">${autorzy(f.autorzy)}</p>` : ''}`)
  if (pasek) document.body.insertAdjacentHTML('beforeend', `<div class="pasek-dol">${link(f.cta.tekst, f.cta.href, 'btn')}</div>`)
}

/** Kopiuje tekst i na chwilę zmienia napis na przycisku */
export async function kopiuj(przycisk, tekst) {
  const napis = przycisk.dataset.napis ??= przycisk.textContent
  try { await navigator.clipboard.writeText(tekst); przycisk.textContent = 'Skopiowane' } catch { przycisk.textContent = 'Zaznacz tekst i skopiuj' }
  setTimeout(() => { przycisk.textContent = napis }, 2400)
}
