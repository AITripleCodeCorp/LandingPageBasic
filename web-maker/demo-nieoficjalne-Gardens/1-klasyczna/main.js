import { $, $$, img, zdjecia, ileZdjec, album } from '../../src/gardens/wspolne.js'
import { ALBUMY } from '../../src/gardens/albumy.js'
import { ZAKRES, OFERTA, PIELEGNACJA, MASZYNY, FILTRY } from '../../src/gardens/dane.js'

const nr = (foto, id) => { const [a, i] = foto.split('-'); return a === id ? i - 1 : 0 }
$('.zakres').innerHTML = ZAKRES.map((z) => `<li><a href="#galeria" data-album="${z.album}" data-nr="${nr(z.foto, z.album)}"><span class="zk">${img(z.foto)}</span><h3>${z.nazwa}</h3><p>${z.opis}</p></a></li>`).join('')
$('.of-kol').innerHTML = OFERTA.map(([t, l]) => `<div><h3>${t}</h3><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')
$('.pieleg ul').innerHTML = PIELEGNACJA.map((x) => `<li>${x}</li>`).join('')
$('.maszyny').innerHTML = MASZYNY.map(([f, t]) => `<li><button data-album="maszyny" data-nr="${f.split('-')[1] - 1}">${img(f)}<span>${t}</span></button></li>`).join('')

let typ = '', wszystkie = false
const lista = ALBUMY.filter((a) => !['projekty', 'izolacja'].includes(a.id))
const rysuj = () => {
  const l = lista.filter((a) => (typ ? a.typ.includes(typ) : a.id !== 'maszyny'))
  $('.albumy').innerHTML = l.slice(0, wszystkie ? 99 : 9).map((a) => `<li><button data-album="${a.id}">${img(a.id + '-1')}<b>${a.nazwa}</b><span>${a.opis}</span><small>${ileZdjec(a.wym.length)}</small></button></li>`).join('')
  $('.wiecej').hidden = wszystkie || l.length <= 9
}
$('.filtry').innerHTML = FILTRY.map(([t, n], i) => `<button data-t="${t}" aria-pressed="${!i}">${n}</button>`).join('')
$('.filtry').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return
  typ = b.dataset.t; $$('.filtry button').forEach((x) => x.setAttribute('aria-pressed', x === b)); rysuj()
})
$('.wiecej').addEventListener('click', () => { wszystkie = true; rysuj() })
rysuj()
