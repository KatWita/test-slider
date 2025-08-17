import users from '../data.js'
const container = document.querySelector('.slider__container')
const prevBtn = document.querySelector('.slide__btn--prev')
const nextBtn = document.querySelector('.slide__btn--next')

let people = [...users]
if (users.length === 2) {
	people = [...users, ...users]
}

container.innerHTML = people
	.map((user, index) => {
		const { img, name, job, text } = user

		let position = 'next'

		if (index === 0) {
			position = 'active'
		}
		if (index === people.length - 1) {
			position = 'last'
		}
		if (users.length <= 1) {
			position = 'active'
		}

		return `<article class="slide ${position}">
    <img src=${img} alt="${name}' photograph" class="slide__img">
    <div class="slide__content">
      <p class="slide__text">${text}</p>
      <div class="slide__user">
        <p class="slide__user-name">${name}</p>
        <p class="slide__user-job">${job}</p>
      </div>
    </div>
  </article>`
	})
	.join('')

const startSlider = type => {
	const active = document.querySelector('.active')
	const last = document.querySelector('.last')

	let next = active.nextElementSibling

	if (!next) {
		next = container.firstElementChild
	}

	active.classList.remove('active')
	last.classList.remove('last')
	next.classList.remove('next')

	if (type === 'prev') {
		active.classList.add('next')
		last.classList.add('active')
		next = last.previousElementSibling
		if (!next) {
			next = container.lastElementChild
		}
		next.classList.remove('next')
		next.classList.add('last')
		return
	}
	active.classList.add('last')
	last.classList.add('next')
	next.classList.add('active')
}
nextBtn.addEventListener('click', () => {
	startSlider()
})
prevBtn.addEventListener('click', () => {
	startSlider('prev')
})
