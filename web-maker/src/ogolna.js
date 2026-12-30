// Wspólny szablon wersji 1-ogolna. Układ jest taki sam u wszystkich, firma podaje tylko dane.
// Czego firma nie ma, tego nie podaje, a szablon to pomija: zdjęcie (albo rysunek w polu svg), karty, minuty,
// cena, godziny, wstawka, opinie. Ceny to lista par [minuty, zł], puste pole to null, a [] znaczy brak ceny.
// Zamiast minut może być napis, np. ['Standard', 150]. Z cenyOd: true każda cena ma przed sobą „od”.
import './ogolna.css'
import './opinie.css'
import { pasekOpinii } from './pasek-opinii.js'
import { autorzy, bezSierot, link } from './firma.js'

const foto = (f, reszta = 'loading="lazy"') => f?.img ? `<img src="${import.meta.env.BASE_URL}img/${f.img}" alt="${f.alt}" ${reszta}>`
  : f?.svg ? `<div class="rysunek"${f.alt ? ` role="img" aria-label="${f.alt}"` : ' aria-hidden="true"'}>${f.svg}</div>` : ''
const lista = (pary) => pary.map(([a, b]) => `<div><dt>${a}</dt><dd>${bezSierot(b)}</dd></div>`).join('')
const od = (g) => { const c = g.uslugi.flatMap((u) => u.ceny.map(([, zl]) => zl)).filter((zl) => zl != null); return c.length ? `<span>od ${Math.min(...c)}&nbsp;zł</span>` : '' }
const cena = (odCeny) => ([min, zl]) => `<span>${min == null ? '' : typeof min === 'number' ? `${min}&nbsp;min` : min}</span><b>${zl == null ? '' : typeof zl === 'number' ? `${odCeny ? 'od&nbsp;' : ''}${zl}&nbsp;zł` : bezSierot(zl)}</b>`
const sekcje = (s) => [s.karty && ['Usługi', '#uslugi'], s.zakres && ['Zakres', '#zakres'], ['cennik', '#cennik'], s.onas && [s.onas.menu ?? 'O nas', '#o-nas'], s.opinie && ['Opinie', '#opinie'], ['Kontakt', '#kontakt']].filter(Boolean)

export function ogolna(s) {
  const grupa = (id) => s.cennik.find((g) => g.id === id)
  const zCenami = s.cennik.some((g) => g.uslugi.some((u) => u.ceny.length))
  const cennik = s.cennikTytul ?? (zCenami ? 'Cennik' : 'Oferta')
  const cta = link(s.cta.tekst, s.cta.href, 'btn')
  document.body.innerHTML = `
  <a class="skip" href="#tresc">Przejdź do treści</a>
  <header class="top"><span class="logo">${bezSierot(s.nazwa)}</span>
    <nav aria-label="Główna">${sekcje(s).map(([t, h]) => link(t === 'cennik' ? cennik : t, h)).join('')}</nav>
    ${link(s.cta.krotko, s.cta.href, 'btn')}</header>
  <main id="tresc">
    <section class="hero${s.zdjecie ? '' : ' bez-foto'}">
      <div><h1>${bezSierot(s.tytul)}</h1><p>${bezSierot(s.opis)}</p><div class="akcje">${cta}<a href="#cennik">${zCenami ? 'Zobacz cennik' : 'Zobacz ofertę'}</a></div></div>
      ${foto(s.zdjecie, 'fetchpriority="high"')}
    </section>
    <dl class="fakty"${s.fakty.length === 4 ? '' : ` style="--ile: ${s.fakty.length}"`}>${lista(s.fakty.map(([n, w]) => [n, w.replace('@', '@<wbr>')]))}</dl>
    ${s.karty ? `<section class="uslugi" id="uslugi">
      <h2>Usługi</h2>
      <ul class="karty">${s.karty.map((k) => `<li><a href="#${k.grupa}">${foto(k)}<h3>${grupa(k.grupa).nazwa}</h3>${od(grupa(k.grupa))}<p>${bezSierot(k.opis)}</p></a></li>`).join('')}</ul>
    </section>` : ''}
    ${s.zakres ? `<section class="zakres" id="zakres"><h2>${bezSierot(s.zakres.tytul)}</h2><div>${s.zakres.grupy.map((g) => `<div>${g.nazwa ? `<h3>${g.nazwa}</h3>` : ''}<ul>${g.lista.map((t) => `<li>${bezSierot(t)}</li>`).join('')}</ul></div>`).join('')}</div></section>` : ''}
    <section class="cennik" id="cennik">
      <h2>${cennik}</h2>${s.cennikOpis ? `<p>${bezSierot(s.cennikOpis)}</p>` : ''}
      <div class="grupy${s.cennik.length === 1 ? ' jedna' : ''}">${s.cennik.map((g) => `<div class="grupa" id="${g.id}">${g.nazwa ? `<h3>${g.nazwa}</h3>` : ''}<ul>${g.uslugi.map((u) => `
        <li><div>${u.nazwa}${u.opis ? `<small>${bezSierot(u.opis)}</small>` : ''}</div>${u.ceny.length ? `<div class="ceny">${u.ceny.map(cena(s.cenyOd)).join('')}</div>` : ''}</li>`).join('')}</ul></div>`).join('')}</div>
    </section>
    ${s.onas ? `<section class="onas${s.onas.img || s.onas.svg ? '' : ' bez-foto'}" id="o-nas">
      ${foto(s.onas)}
      <div><h2>${bezSierot(s.onas.tytul)}</h2>${s.onas.tekst.map((t) => `<p>${bezSierot(t)}</p>`).join('')}<ul>${s.onas.lista.map((t) => `<li>${bezSierot(t)}</li>`).join('')}</ul></div>
    </section>` : ''}
    ${s.wstawka ? `<section class="wstawka"><h2>${bezSierot(s.wstawka.tytul)}</h2><div><p>${bezSierot(s.wstawka.tekst)}</p>${s.wstawka.link ? link(...s.wstawka.link) : ''}</div></section>` : ''}
    ${s.opinie ? `<section class="opinie" id="opinie" aria-labelledby="op">
      <div class="opinie-top">
        <div><h2 id="op">Opinie klientów</h2><div class="srednia"><b>${s.opinie.srednia}</b><span data-gwiazdki></span><span>${s.opinie.ile}&nbsp;opinii na Booksy</span></div></div>
        <p>${link('Wszystkie opinie na Booksy', s.opinie.href)}<button type="button" data-stop>Zatrzymaj</button></p>
      </div>
      <ul class="tasma" data-tor tabindex="0" aria-label="Fragmenty opinii klientów"></ul>
    </section>` : ''}
    <section class="kontakt" id="kontakt">
      <div><h2>Kontakt</h2>${s.kontakt.adres ? `<p class="adres">${s.kontakt.adres}</p>` : ''}${cta}<p class="linki">${s.kontakt.linki.map(([t, h]) => link(t, h)).join('')}</p></div>
      <div>${s.kontakt.godziny ? `<dl class="godziny">${lista(s.kontakt.godziny)}</dl>` : ''}${s.kontakt.uwaga ? `<p>${bezSierot(s.kontakt.uwaga)}</p>` : ''}</div>
    </section>
  </main>
  <footer class="stopka"><p>${bezSierot(s.stopka)}</p><a href="${s.salon}">Porównaj wersje strony</a>${s.autorzy ? `<p class="autorzy">${autorzy(s.autorzy)}</p>` : ''}</footer>
  <div class="pasek">${cta}</div>`
  if (s.opinie) pasekOpinii(document.querySelector('#opinie'), s.opinie.lista)
}
