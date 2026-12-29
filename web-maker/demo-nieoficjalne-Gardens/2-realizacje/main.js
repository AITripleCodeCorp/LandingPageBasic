import { $, $$, img, src, zdjecia, otworz, album, ileZdjec } from '../../src/gardens/wspolne.js'
import { ALBUMY } from '../../src/gardens/albumy.js'
import { ZAKRES, PIELEGNACJA, FILTRY } from '../../src/gardens/dane.js'

$('.panele').innerHTML = [['radlna', 0], ['skandynawski', 1], ['przeczyca', 0], ['ilkowice', 4], ['drewno', 1]].map(([id, i]) => `<li><button data-album="${id}" data-nr="${i}">${img(`${id}-${i + 1}`, album(id).opis).replace('loading="lazy"', '')}<span><b>${album(id).nazwa}</b><i>${album(id).opis}</i></span></button></li>`).join('')

// Lista miejscowości: najechanie pokazuje zdjęcie, kliknięcie otwiera całą realizację
const MIEJSCA = ['tarnow2025', 'lisia', 'radlna', 'przeczyca', 'zglobice', 'ilkowice', 'dabrowa', 'koszycew', 'wola', 'zawada', 'tuchow', 'wisnicz', 'krakow'].map(album)
$('.miejsca ol').innerHTML = MIEJSCA.map((a) => `<li><button data-album="${a.id}">${img(a.id + '-1')}<b>${a.nazwa}</b><span>${a.opis}</span><small>${ileZdjec(a.wym.length)}</small></button></li>`).join('')
const kadr = (a) => { $('.m-kadr img').src = src(a.id + '-1'); $('.m-kadr p').textContent = a.opis; $$('.miejsca li button').forEach((b) => b.classList.toggle('on', b.dataset.album === a.id)) }
for (const z of ['pointerover', 'focusin']) $('.miejsca ol').addEventListener(z, (e) => { const b = e.target.closest('button'); if (b) kadr(album(b.dataset.album)) })
kadr(MIEJSCA[0])

// Ściana zdjęć: po jednym z każdego albumu na zmianę, żeby sąsiednie zdjęcia się różniły
const przeplot = (l) => { l = [...l.slice(3), ...l.slice(0, 3)]; const o = []; for (let i = 0; i < 9; i++) for (const a of l) { const f = zdjecia(a)[i]; if (f) o.push(f) } return o }
let fotki = [], ile = 24
const rysuj = (typ) => {
  fotki = przeplot(ALBUMY.filter((a) => (typ ? a.typ.includes(typ) : !['projekty', 'izolacja', 'maszyny'].includes(a.id)))).filter((f) => f.w >= f.h)
  dorysuj()
}
const dorysuj = () => {
  $('.sciana').innerHTML = fotki.slice(0, ile).map((f, i) => `<button data-i="${i}" style="--p:${(f.w / f.h).toFixed(3)}">${img(f.n, `${f.a.nazwa}: ${f.a.opis}`)}<span>${f.a.nazwa}</span></button>`).join('')
  $('.wiecej').hidden = fotki.length <= ile
}
$('.sciana').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) otworz(fotki, +b.dataset.i) })
$('.wiecej').addEventListener('click', () => { ile += 36; dorysuj() })
$('.filtry').innerHTML = FILTRY.map(([t, n], i) => `<button data-t="${t}" aria-pressed="${!i}">${n}</button>`).join('')
$('.filtry').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('.filtry button').forEach((x) => x.setAttribute('aria-pressed', x === b)); ile = 24; rysuj(b.dataset.t) })
rysuj('')

$('.of').innerHTML = ZAKRES.map((z, i) => `<details name="of"${i ? '' : ' open'}><summary>${z.nazwa}</summary><div><p>${z.opis}</p><div class="of-f">${[z.foto, ...zdjecia(album(z.album)).map((f) => f.n).filter((n) => n !== z.foto)].slice(0, 3).map((n) => `<button data-album="${n.split('-')[0]}" data-nr="${n.split('-')[1] - 1}">${img(n, z.nazwa)}</button>`).join('')}</div></div></details>`).join('')
$('.piel').innerHTML = PIELEGNACJA.map((x) => `<li>${x}</li>`).join('')
