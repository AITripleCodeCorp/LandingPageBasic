const btn = document.querySelector('.menu-btn')
const menu = document.querySelector('.menu')

function toggle(open) {
  menu.classList.toggle('open', open)
  btn.setAttribute('aria-expanded', open)
}
btn.addEventListener('click', () => toggle(!menu.classList.contains('open')))
menu.addEventListener('click', () => toggle(false))

document.querySelector('#form').addEventListener('submit', (e) => {
  e.preventDefault()
  e.target.reset()
  document.querySelector('.form-ok').hidden = false
})
