import jsMCQ from './data.js'

const displayQus = document.querySelector('.display-quiz .card-header h5')
const displayOption = document.querySelector('.display-quiz .card-body ul')
const displayList = document.querySelector('.qus-list ul')
const displayButtons = document.querySelector('.displayquiz-button')
const prev = document.getElementById('prev')
const next = document.getElementById('next')

let currentQue = 0

const handleNext = () => {
  displayQus.textContent = `${currentQue + 1}). ` + jsMCQ[currentQue].question
  displayOption.innerHTML = ''
  // option array
  jsMCQ[currentQue].options.forEach(option => {
    let li = document.createElement('li')
    let input = document.createElement('input')
    let label = document.createElement('label')
    input.type = 'radio'
    input.name = currentQue
    input.value = option
    input.checked = jsMCQ[currentQue].userAnswer == option
    li.appendChild(input)
    label.textContent = option
    li.appendChild(label)
    displayOption.appendChild(li)
  })
  if (currentQue < jsMCQ.length - 1) {
    currentQue++
  }
  const options = document.querySelectorAll('.display-quiz .card-body input[type="radio"]')
  options.forEach(option => {
    option.addEventListener('change', e => {
      const { name, value } = e.target
      jsMCQ[name].userAnswer = value
    })
  })
  displayButtons.innerHTML = ''
  jsMCQ.forEach((element, index) => {
    let btn = document.createElement('button')
    let btnColor = element.userAnswer ? 'btn-success' : 'btn-danger'
    btn.classList.add('btn', btnColor)
    btn.textContent = index + 1
    displayButtons.appendChild(btn)

    btn.addEventListener('click', () => {
      currentQue = index
      handleNext()
    })
  })
}

const handlePrev = () => {
  if (currentQue > 1) {
    currentQue -= 2;
    handleNext()
  }
}

next.addEventListener('click', handleNext)
prev.addEventListener('click', handlePrev)
const handleLeftList = () => {
  jsMCQ.forEach((value, index) => {
    const li = document.createElement('li')
    li.classList.add('px-2', 'py-1')
    li.innerHTML = `
            <button class="btn w-100 btnsm" data-number="${index + 1}"><span class="q-text">Question</span></button>
            `
    displayList.appendChild(li)
  })
}

handleLeftList()

const listButtons = document.querySelectorAll('.qus-list ul button')
listButtons.forEach((element, index) => {
  element.addEventListener('click', e => {
    currentQue = index
    handleNext()
  })
})
const quizSubmit = document.querySelector('#quiz-submit')
const quizSection = document.querySelector('#quizSection')
const resultsSection = document.querySelector('#resultsSection')

let timeLeft = 600 // sir change the value to 10 to quickly see this feature
let timerInterval = 0

const initializeTimer = () => {
  timerInterval = setInterval(() => {
    timeLeft--
    updateTimerDisplay()
  }, 1000)
}

const updateTimerDisplay = () => {
  let m = timeLeft / 60 | 0
  let s = timeLeft % 60
  m = m < 10 ? '0' + m : m
  s = s < 10 ? '0' + s : s
  document.querySelector('#timerText').textContent = m + ':' + s
  if (m == 0 & s == 0) {
    submitQuiz()
  }
  
}

const submitQuiz = () => {
  clearInterval(timerInterval)
  let count = 0
  jsMCQ.forEach(element => {
    if (element.correctAnswer == element.userAnswer) {
      count++
    }
  })

  quizContainer.style.display = 'none'
  resultsSection.classList.remove('hidden-section')
  resultsSection.style.display = 'block'

  document.querySelector('#scoreText').textContent = `${count} / ${jsMCQ.length}`
}

const result = () => {
  submitQuiz()
}

const startSection = document.querySelector('#startSection')
const quizContainer = document.querySelector('#quizContainer')
const startQuizBtn = document.querySelector('#startQuizBtn')

startQuizBtn.addEventListener('click', () => {
  startSection.style.display = 'none'
  quizContainer.style.display = 'block'
  handleNext()
  initializeTimer()
})

quizSubmit.addEventListener('click', result)