// Formularz rezerwacji wspólny dla wersji 3 i 4. Każda strona ma własne style.
import { zabiegi, terminy, dodajDni, klucz, hhmm, kiedy, telefonOk, plikIcs, najblizszy } from './oferta.js'

export function rezerwacja(form) {
  const $ = (s) => form.querySelector(s)
  const stan = { z: null, d: null, t: null }
  const teraz = new Date()
  const dni = Array.from({ length: 14 }, (_, i) => dodajDni(teraz, i))
  const fDzien = new Intl.DateTimeFormat('pl', { weekday: 'short' })
  const fMies = new Intl.DateTimeFormat('pl', { month: 'short' })

  $('[data-zabiegi]').innerHTML = zabiegi.map((z) => `
    <label class="opcja"><input type="radio" name="zabieg" value="${z.id}"><span class="opcja-in"><span>${z.nazwa}</span><span class="meta">${z.czas} min, ${z.cena} zł</span></span></label>`).join('')

  function rysujDni() {
    const czas = stan.z?.czas ?? 30
    if (stan.d && !terminy(stan.d, czas).length) stan.d = stan.t = null
    $('[data-dni]').innerHTML = dni.map((d) => {
      const n = terminy(d, czas).length
      const on = stan.d && klucz(d) === klucz(stan.d)
      const pelna = new Intl.DateTimeFormat('pl', { weekday: 'long', day: 'numeric', month: 'long' }).format(d)
      return `<label class="dzien"><input type="radio" name="dzien" value="${klucz(d)}" ${n ? '' : 'disabled'} ${on ? 'checked' : ''} aria-label="${pelna}${n ? '' : ', brak terminów'}"><span class="dzien-in"><span class="meta">${fDzien.format(d)}</span><b>${d.getDate()}</b><span class="meta">${fMies.format(d)}</span></span></label>`
    }).join('')
  }

  // Na telefonie lista dni się przewija, więc ustawiamy ją na wybranym lub pierwszym wolnym dniu
  function przewinDni() {
    const box = $('[data-dni]')
    const el = (box.querySelector(':checked') ?? box.querySelector('input:not(:disabled)'))?.parentElement
    if (el && box.scrollWidth > box.clientWidth) box.scrollLeft = el.offsetLeft - box.offsetLeft - 20
  }

  function rysujGodziny() {
    const box = $('[data-godziny]')
    if (!stan.z || !stan.d) {
      box.innerHTML = `<p class="pusto">${stan.z ? 'Wybierz dzień, pokażemy wolne godziny' : 'Wybierz zabieg i dzień, pokażemy wolne godziny'}</p>`
      return
    }
    const lista = terminy(stan.d, stan.z.czas)
    if (!lista.includes(stan.t)) stan.t = null
    box.innerHTML = lista.map((t) => `<label class="godzina"><input type="radio" name="godzina" value="${t}" ${t === stan.t ? 'checked' : ''}><span class="godzina-in">${hhmm(t)}</span></label>`).join('')
  }

  function podsumuj() {
    const set = (k, v) => { const el = $(`[data-s="${k}"]`); el.textContent = v ?? 'Nie wybrano'; el.classList.toggle('brak', !v) }
    set('zabieg', stan.z?.nazwa)
    set('dzien', stan.d && kiedy(stan.d))
    set('godzina', stan.t != null && stan.z ? `${hhmm(stan.t)} do ${hhmm(stan.t + stan.z.czas)}` : null)
    $('[data-s="cena"]').textContent = stan.z ? `${stan.z.cena} zł` : '0 zł'
  }

  const blad = (k, txt) => {
    const el = $(`[data-blad="${k}"]`)
    el.textContent = txt || ''
    const pole = form.elements[k]
    if (pole instanceof HTMLInputElement) pole.setAttribute('aria-invalid', String(!!txt))
  }

  form.addEventListener('change', (e) => {
    const { name, value } = e.target
    if (name === 'zabieg') { stan.z = zabiegi.find((z) => z.id === value); rysujDni(); przewinDni(); rysujGodziny(); blad('zabieg') }
    if (name === 'dzien') { stan.d = dni.find((d) => klucz(d) === value); rysujGodziny(); blad('dzien') }
    if (name === 'godzina') { stan.t = Number(value); blad('godzina') }
    podsumuj()
  })
  form.addEventListener('input', (e) => { if (['imie', 'telefon'].includes(e.target.name)) blad(e.target.name) })

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const imie = form.elements.imie.value.trim()
    const bledy = {
      zabieg: !stan.z && 'Wybierz zabieg',
      dzien: !stan.d && 'Wybierz dzień',
      godzina: stan.z && stan.d && stan.t == null && 'Wybierz godzinę',
      imie: !imie && 'Wpisz imię',
      telefon: !telefonOk(form.elements.telefon.value) && 'Wpisz 9 cyfr numeru telefonu',
    }
    for (const [k, v] of Object.entries(bledy)) blad(k, v)
    const pierwszy = Object.keys(bledy).find((k) => bledy[k])
    if (pierwszy) {
      const pole = form.querySelector(`[name="${pierwszy}"]:not(:disabled)`)
      pole?.focus({ preventScroll: true })
      $(`[data-blad="${pierwszy}"]`).scrollIntoView({ block: 'center', behavior: 'smooth' })
      return
    }
    const ok = form.parentElement.querySelector('[data-ok]')
    ok.querySelector('[data-ok-tekst]').textContent = `${stan.z.nazwa}, ${kiedy(stan.d)} o ${hhmm(stan.t)}`
    ok.querySelector('[data-ics]').href = plikIcs(stan.z, stan.d, stan.t)
    form.hidden = true
    ok.hidden = false
    ok.focus({ preventScroll: true })
    ok.scrollIntoView({ block: 'center', behavior: 'smooth' })
    ok.querySelector('[data-nowa]').onclick = () => {
      form.reset(); Object.assign(stan, { z: null, d: null, t: null })
      ok.hidden = true; form.hidden = false
      rysujDni(); rysujGodziny(); podsumuj()
      form.scrollIntoView({ block: 'start', behavior: 'smooth' })
    }
  })

  function wybierz(id, termin) {
    const r = form.querySelector(`[name="zabieg"][value="${id}"]`)
    if (!r) return
    r.checked = true
    stan.z = zabiegi.find((z) => z.id === id)
    if (termin) { stan.d = dni.find((d) => klucz(d) === klucz(termin.d)) ?? null; stan.t = stan.d ? termin.t : null }
    blad('zabieg'); rysujDni(); przewinDni(); rysujGodziny(); podsumuj()
  }

  rysujDni(); przewinDni(); rysujGodziny(); podsumuj()
  return { wybierz, najblizszy: (id) => najblizszy(zabiegi.find((z) => z.id === id)?.czas) }
}
