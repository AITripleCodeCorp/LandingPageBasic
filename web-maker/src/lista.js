// Filtr listy firm. Statusy i liczby bierze z etykiet w HTML, więc wystarczy zmienić samą etykietę.
const BRAK = 'Bez etykiety'
const skrot = (t) => t.toLowerCase().replaceAll('ł', 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-')

const firmy = [...document.querySelectorAll('.salony li')].map((li) => ({
  li,
  status: li.querySelector('.etykieta')?.textContent.trim() ?? BRAK,
}))
const statusy = [...new Set(firmy.map((f) => f.status))].sort((a, b) => (a === BRAK) - (b === BRAK))
const pasek = document.querySelector('.filtry')

const przyciski = [null, ...statusy].map((status) => {
  const b = document.createElement('button')
  b.type = 'button'
  const ile = document.createElement('span')
  ile.textContent = firmy.filter((f) => !status || f.status === status).length
  b.append(`${status ?? 'Wszystkie'} `, ile)
  b.addEventListener('click', () => {
    // Wybór zostaje w adresie, żeby nie zniknął po powrocie ze strony firmy
    history.replaceState(null, '', status ? `#${skrot(status)}` : location.pathname + location.search)
    pokaz()
  })
  pasek.append(b)
  return { b, status }
})

function pokaz() {
  const wybrany = statusy.find((s) => `#${skrot(s)}` === location.hash) ?? null
  for (const { b, status } of przyciski) b.setAttribute('aria-pressed', status === wybrany)
  for (const { li, status } of firmy) li.hidden = wybrany !== null && status !== wybrany
}

addEventListener('hashchange', pokaz)
pokaz()
pasek.hidden = false
