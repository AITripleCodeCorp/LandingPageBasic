import { wspolne } from '../../src/firma.js'
import { firma } from '../../src/firmy/zajac.js'
import { komoda, male } from '../../src/firmy/zajac-meble.js'

const $ = (s) => document.querySelector(s)
$('[data-komoda]').innerHTML = komoda()
$('[data-male]').innerHTML = [['rama', 'Ramy luster'], ['szafka', 'Szafki'], ['szkatulka', 'Szkatułki']].map(([k, t]) => `<li><svg viewBox="0 0 200 214" aria-hidden="true">${male[k]}</svg>${t}</li>`).join('')
wspolne(firma)

const przyciski = [...document.querySelectorAll('[data-co]')], wszystko = $('[data-wszystko]')
const zrobione = (co) => przyciski.find((b) => b.dataset.co === co).getAttribute('aria-pressed') === 'true'
const ustaw = (co, tak) => { przyciski.find((b) => b.dataset.co === co).setAttribute('aria-pressed', tak); $('[data-komoda]').classList.toggle(`po-${co}`, tak) }
function stan() {
  const zostalo = 5 - ['owady', 'ubytki', 'elementy', 'fornir'].filter(zrobione).length - (zrobione('wosk') || zrobione('politura'))
  $('[data-stan]').textContent = ['Gotowa', 'Została jedna praca', 'Zostały dwie prace', 'Zostały trzy prace', 'Zostały cztery prace', 'Pięć prac do zrobienia'][zostalo]
  wszystko.textContent = zostalo ? 'Napraw wszystko' : 'Zacznij od nowa'
}
przyciski.forEach((b) => b.addEventListener('click', () => {
  const co = b.dataset.co, tak = !zrobione(co)
  if (tak && co === 'wosk') ustaw('politura', false)
  if (tak && co === 'politura') ustaw('wosk', false)
  ustaw(co, tak); stan()
}))
wszystko.addEventListener('click', () => {
  const tak = !['owady', 'ubytki', 'elementy', 'fornir'].every(zrobione) || !(zrobione('wosk') || zrobione('politura'))
  przyciski.forEach((b, i) => setTimeout(() => { ustaw(b.dataset.co, tak && b.dataset.co !== 'wosk'); stan() }, tak ? i * 260 : 0))
})
