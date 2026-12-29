// Wspólny szablon wersji 1-ogolna. Układ jest taki sam u wszystkich, salon podaje tylko dane.
import './ogolna.css'
import './opinie.css'
import { pasekOpinii } from './pasek-opinii.js'

const bezSierot = (t) => t.replace(/(^|[ (])([aiouwz]) /gi, '$1$2\u00a0').replace(/(\d) (?=min|zł|lat|opinii)/g, '$1\u00a0').replace(/\d+:\d\d–\d+:\d\d/g, '<span class="razem">$&</span>')
const foto = (f, reszta = 'loading="lazy"') => `<img src="${import.meta.env.BASE_URL}img/${f.img}" alt="${f.alt}" ${reszta}>`
const link = (t, href, klasa = '') => `<a${klasa && ` class="${klasa}"`} href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`
const lista = (pary) => pary.map(([a, b]) => `<div><dt>${a}</dt><dd>${bezSierot(b)}</dd></div>`).join('')
const od = (g) => Math.min(...g.uslugi.flatMap((u) => u.ceny.map(([, zl]) => zl)))

export function ogolna(s) {
  const grupa = (id) => s.cennik.find((g) => g.id === id)
  const cta = link(s.cta.tekst, s.cta.href, 'btn')
  document.body.innerHTML = `
  <a class="skip" href="#tresc">Przejdź do treści</a>
  <header class="top"><span class="logo">${bezSierot(s.nazwa)}</span>
    <nav aria-label="Główna"><a href="#uslugi">Usługi</a><a href="#cennik">Cennik</a><a href="#o-nas">O nas</a>${s.opinie ? '<a href="#opinie">Opinie</a>' : ''}<a href="#kontakt">Kontakt</a></nav>
    ${link(s.cta.krotko, s.cta.href, 'btn')}</header>
  <main id="tresc">
    <section class="hero">
      <div><h1>${bezSierot(s.tytul)}</h1><p>${bezSierot(s.opis)}</p><div class="akcje">${cta}<a href="#cennik">Zobacz cennik</a></div></div>
      ${foto(s.zdjecie, 'fetchpriority="high"')}
    </section>
    <dl class="fakty">${lista(s.fakty)}</dl>
    <section class="uslugi" id="uslugi">
      <h2>Usługi</h2>
      <ul class="karty">${s.karty.map((k) => `<li><a href="#${k.grupa}">${foto(k)}<h3>${grupa(k.grupa).nazwa}</h3><span>od ${od(grupa(k.grupa))}&nbsp;zł</span><p>${bezSierot(k.opis)}</p></a></li>`).join('')}</ul>
    </section>
    <section class="cennik" id="cennik">
      <h2>Cennik</h2>
      <div class="grupy">${s.cennik.map((g) => `<div class="grupa" id="${g.id}"><h3>${g.nazwa}</h3><ul>${g.uslugi.map((u) => `
        <li><div>${u.nazwa}${u.opis ? `<small>${bezSierot(u.opis)}</small>` : ''}</div><div class="ceny">${u.ceny.map(([min, zl]) => `<span>${min}&nbsp;min</span><b>${zl}&nbsp;zł</b>`).join('')}</div></li>`).join('')}</ul></div>`).join('')}</div>
    </section>
    <section class="onas" id="o-nas">
      ${foto(s.onas)}
      <div><h2>${bezSierot(s.onas.tytul)}</h2>${s.onas.tekst.map((t) => `<p>${bezSierot(t)}</p>`).join('')}<ul>${s.onas.lista.map((t) => `<li>${bezSierot(t)}</li>`).join('')}</ul></div>
    </section>
    <section class="wstawka"><h2>${bezSierot(s.wstawka.tytul)}</h2><div><p>${bezSierot(s.wstawka.tekst)}</p>${s.wstawka.link ? link(...s.wstawka.link) : ''}</div></section>
    ${s.opinie ? `<section class="opinie" id="opinie" aria-labelledby="op">
      <div class="opinie-top">
        <div><h2 id="op">Opinie klientów</h2><div class="srednia"><b>${s.opinie.srednia}</b><span data-gwiazdki></span><span>${s.opinie.ile}&nbsp;opinii na Booksy</span></div></div>
        <p>${link('Wszystkie opinie na Booksy', s.opinie.href)}<button type="button" data-stop>Zatrzymaj</button></p>
      </div>
      <ul class="tasma" data-tor tabindex="0" aria-label="Fragmenty opinii klientów"></ul>
    </section>` : ''}
    <section class="kontakt" id="kontakt">
      <div><h2>Kontakt</h2><p class="adres">${s.kontakt.adres}</p>${cta}<p class="linki">${s.kontakt.linki.map(([t, h]) => link(t, h)).join('')}</p></div>
      <div><dl class="godziny">${lista(s.kontakt.godziny)}</dl>${s.kontakt.uwaga ? `<p>${bezSierot(s.kontakt.uwaga)}</p>` : ''}</div>
    </section>
  </main>
  <footer class="stopka"><p>${bezSierot(s.stopka)}</p><a href="${s.salon}">Porównaj wersje strony</a></footer>
  <div class="pasek">${cta}</div>`
  if (s.opinie) pasekOpinii(document.querySelector('#opinie'), s.opinie.lista)
}
