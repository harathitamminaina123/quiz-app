let timer;
let timeLeft = 10;  // seconds per question
let questions = [];
let currentQuestionIndex = 0;
let userAnswers = [];

const startContainer = document.getElementById("start-container");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");

const nameInput = document.getElementById("name-input");
const emailInput = document.getElementById("email-input");
const categorySelect = document.getElementById("category-select");
const startBtn = document.getElementById("start-btn");

const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const nextBtn = document.getElementById("next-btn");
const backBtn = document.getElementById("back-btn");

const resultName = document.getElementById("result-name");
const resultEmail = document.getElementById("result-email");
const resultAttempted = document.getElementById("result-attempted");
const resultCorrect = document.getElementById("result-correct");
const resultWrong = document.getElementById("result-wrong");
const resultScore = document.getElementById("result-score");

function loadCategories() {
  categorySelect.innerHTML = `<option value="" disabled selected>Select category</option>`;
  for (const category in allQuestions) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  }
}

startBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const category = categorySelect.value;

  if (!name || !email || !category) {
    alert("Please enter name, email, and select a category.");
    return;
  }

  questions = allQuestions[category];
  currentQuestionIndex = 0;
  userAnswers = Array(questions.length).fill(null);

  startContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  resultContainer.classList.add("hidden");

  showQuestion();
});

function showQuestion() {
  startTimer();
  const questionObj = questions[currentQuestionIndex];
  questionText.textContent = `Q${currentQuestionIndex + 1}: ${questionObj.question}`;
  answersContainer.innerHTML = "";

  questionObj.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = `${index + 1}. ${answer.text}`;
    btn.disabled = false;
    btn.addEventListener("click", selectAnswer);
    answersContainer.appendChild(btn);
  });

  updateAnswerButtons();

  backBtn.disabled = currentQuestionIndex === 0;
  nextBtn.textContent = currentQuestionIndex === questions.length - 1 ? "Finish" : "Next";
  nextBtn.disabled = userAnswers[currentQuestionIndex] === null;
}

function selectAnswer(e) {
  clearInterval(timer);

  const selectedBtn = e.target;
  const selectedIndex = Array.from(answersContainer.children).indexOf(selectedBtn);
  userAnswers[currentQuestionIndex] = selectedIndex;

  updateAnswerButtons();

  disableAnswers();
  nextBtn.disabled = false;
}

function updateAnswerButtons() {
  const buttons = answersContainer.querySelectorAll("button");
  buttons.forEach((btn, idx) => {
    btn.classList.toggle("selected", userAnswers[currentQuestionIndex] === idx);
  });
}

function disableAnswers() {
  Array.from(answersContainer.children).forEach(button => {
    button.disabled = true;
  });
}

function startTimer() {
  clearInterval(timer);
  timeLeft = 10;  // reset timer
  const timerElement = document.getElementById('timer');
  if (timerElement) {
    timerElement.textContent = `Time left: ${timeLeft}s`;
  }

  timer = setInterval(() => {
    timeLeft--;
    if (timerElement) {
      timerElement.textContent = `Time left: ${timeLeft}s`;
    }

    if (timeLeft <= 0) {
      clearInterval(timer);
      // Time's up - disable answers, allow user to continue
      disableAnswers();
      nextBtn.disabled = false;
    }
  }, 1000);
}

nextBtn.addEventListener("click", () => {
  if (currentQuestionIndex === questions.length - 1) {
    showResults();
  } else {
    currentQuestionIndex++;
    showQuestion();
  }
});

backBtn.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion();
  }
});

function showResults() {
  clearInterval(timer);
  quizContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  let correctCount = 0;
  let attemptedCount = 0;

  userAnswers.forEach((answerIndex, idx) => {
    if (answerIndex !== null) {
      attemptedCount++;
      if (questions[idx].answers[answerIndex].correct) {
        correctCount++;
      }
    }
  });

  const wrongCount = attemptedCount - correctCount;

  resultName.textContent = `Name: ${name}`;
  resultEmail.textContent = `Email: ${email}`;
  resultAttempted.textContent = `Attempted: ${attemptedCount} / ${questions.length}`;
  resultCorrect.textContent = `Correct: ${correctCount}`;
  resultWrong.textContent = `Wrong: ${wrongCount}`;
  resultScore.textContent = `Score: ${correctCount}`;
}

loadCategories();


