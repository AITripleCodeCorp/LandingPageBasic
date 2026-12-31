import { wspolne } from '../../src/firma.js'
import { $, $$, menu, powieksz, typografia } from '../../src/strona.js'
import { firma, USLUGI, REALIZACJE, duze } from '../../src/remart/dane.js'

// Trzy realizacje: dwa zdjęcia widać od razu, resztę otwiera przycisk
const foto = Object.fromEntries(REALIZACJE.map((r) => [r.id, r]))
const LISTA = [foto.kamien, foto.bursztyn, { ...foto.inne, id: 'inne', nazwa: 'Poddasze, cegła i hol', opis: 'Łazienka pod skosem, ceglana ściana, hol z oknami dachowymi i ciemne łazienki.', foto: [...foto.poddasze.foto, ...foto.inne.foto] }]
const PARY = { kamien: ['wanna', 'umywalka-kamien'], bursztyn: ['bursztyn-2', 'bursztyn-prysznic'], inne: ['poddasze', 'cegla'] }
$('.prace').innerHTML = `<h2>Realizacje</h2>` + Object.entries(PARY).map(([id, para]) => {
  const r = LISTA.find((x) => x.id === id), foto = [...para.map((n) => r.foto.find((f) => f[0] === n)), ...r.foto.filter((f) => !para.includes(f[0]))]
  return `<article><div class="p-duze">${duze(...foto[0])}</div><div class="p-bok">${duze(...foto[1])}<h3>${r.nazwa}</h3><p>${r.opis}</p><button class="btn obrys" type="button" data-galeria>Zobacz wszystkie zdjęcia (${foto.length})</button></div><div hidden>${foto.slice(2).map((f) => duze(...f)).join('')}</div></article>`
}).join('')
$('.uslugi dl').innerHTML = USLUGI.map(([n, o]) => `<div><dt>${n}</dt><dd>${o}</dd></div>`).join('')

wspolne(firma); menu(); powieksz(); typografia()
$$('[data-galeria]').forEach((b) => b.addEventListener('click', () => $('[data-duze]', b.closest('article')).click()))
// Nagłówek jest przezroczysty tylko na zdjęciu
new IntersectionObserver(([e]) => $('.gora').classList.toggle('pelna', !e.isIntersecting), { rootMargin: '-90px 0px 0px' }).observe($('.start'))
