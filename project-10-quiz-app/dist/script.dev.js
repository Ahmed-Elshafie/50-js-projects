"use strict";

// QUIZ-APP
//Fetch a random questions from based on selected category
var configContainer = document.querySelector('.config-container');
var quizContainer = document.querySelector('.quiz-container');
var answerOptions = document.querySelector('.answer-options');
var nextQuestionBtn = document.querySelector('.next-question-btn');
var questionStatus = document.querySelector('.question-status');
var timerDisplay = document.querySelector('.time-duration');
var resultContainer = document.querySelector('.result-container'); // Quis state variables

var QUIZ_TIME_LIMIT = 15;
var currentTime = QUIZ_TIME_LIMIT;
var timer = null;
var quizCategory = 'programming';
var numberOfQuestion = 5;
var currentQuestion = null;
var questionIndexHistory = [];
var correctAnswerCount = 0; // Display the quiz result and hide the quiz container

var showQuizResult = function showQuizResult() {
  quizContainer.style.display = 'none';
  resultContainer.style.display = 'block';
  var resultText = "You got <b>".concat(correctAnswerCount, "</b> out of <b>").concat(numberOfQuestion, "</b> Keep practicing!");
  document.querySelector('.result-message').innerHTML = resultText;
}; // Clear and reset Timer


var resetTimer = function resetTimer() {
  clearInterval(timer);
  currentTime = QUIZ_TIME_LIMIT;
  timerDisplay.textContent = "".concat(currentTime, "s");
}; // Initialize and start the timer for the current question


var startTimer = function startTimer() {
  timer = setInterval(function () {
    currentTime--;
    timerDisplay.textContent = "".concat(currentTime, "s");

    if (currentTime <= 0) {
      clearInterval(timer);
      highlightCorrectAnswer();
      nextQuestionBtn.style.visibility = 'visible';
      quizContainer.querySelector('.quiz-timer').style.background = '#DD0303'; // Disable all answer options after one option is selected

      answerOptions.querySelectorAll('.answer-option').forEach(function (option) {
        return option.style.pointerEvents = 'none';
      });
    }
  }, 1000);
}; //Fetch a random question if all questions have been used


var getRandomQuestion = function getRandomQuestion() {
  var categoryQuestions = questions.find(function (cat) {
    return cat.category.toLowerCase() === quizCategory.toLowerCase();
  }).questions || []; // Show the results if all questions

  if (questionIndexHistory.length >= Math.min(categoryQuestions.length, numberOfQuestion)) {
    return showQuizResult();
  } // Filter out already asked questions and choose a random one


  var availableQuestions = categoryQuestions.filter(function (_, index) {
    return !questionIndexHistory.includes(index);
  });
  var randomQuestion = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
  questionIndexHistory.push(categoryQuestions.indexOf(randomQuestion));
  return randomQuestion;
}; //Highlight the correct answer option and add icon


var highlightCorrectAnswer = function highlightCorrectAnswer() {
  var correctOption = answerOptions.querySelectorAll('.answer-option')[currentQuestion.correctAnswer];
  correctOption.classList.add('correct'); //Insert icon based on correctness

  var iconHTML = "<span class='material-symbols-rounded'>check_circle </span>";
  correctOption.insertAdjacentHTML('beforeend', iconHTML);
}; //Handle the user answer selection


var handleAnswer = function handleAnswer(option, answerIndex) {
  clearInterval(timer);
  var isCorrect = currentQuestion.correctAnswer === answerIndex;
  option.classList.add(isCorrect ? 'correct' : 'incorrect');
  !isCorrect ? highlightCorrectAnswer() : correctAnswerCount++; //Insert icon based on correctness

  var iconHTML = "<span class=\"material-symbols-rounded\">".concat(isCorrect ? 'check_circle' : 'cancel', "</span>");
  option.insertAdjacentHTML('beforeend', iconHTML); // Disable all answer options after one option is selected

  answerOptions.querySelectorAll('.answer-option').forEach(function (option) {
    option.style.pointerEvents = 'none';
    nextQuestionBtn.style.visibility = 'visible';
  });
}; //Render the current question and its options in the quiz


var renderQuestion = function renderQuestion() {
  currentQuestion = getRandomQuestion();
  if (!currentQuestion) return;
  resetTimer();
  startTimer(); //Update the UI

  answerOptions.innerHTML = '';
  nextQuestionBtn.style.visibility = 'hidden';
  quizContainer.querySelector('.quiz-timer').style.background = '#e77737';
  document.querySelector('.question-text').textContent = currentQuestion.question;
  questionStatus.innerHTML = "<b>".concat(questionIndexHistory.length, "</b> of <b>").concat(numberOfQuestion, "</b> Questions"); // Create option <li> elements, and append them, and add click eventListener

  currentQuestion.options.forEach(function (option, index) {
    var li = document.createElement('li');
    li.classList.add('answer-option');
    li.textContent = option;
    answerOptions.appendChild(li);
    li.addEventListener('click', function () {
      handleAnswer(li, index);
    });
  });
}; //Start the quiz and render  the questions


var startQuiz = function startQuiz() {
  configContainer.style.display = 'none';
  quizContainer.style.display = 'block'; //Update the quiz category and number questions

  quizCategory = configContainer.querySelector('.category-option.active').textContent;
  numberOfQuestion = parseInt(configContainer.querySelector('.question-option.active').textContent);
  renderQuestion();
}; //Highlight the selected option on click - category or no. of questions


document.querySelectorAll('.category-option, .question-option').forEach(function (option) {
  option.addEventListener('click', function () {
    option.parentNode.querySelector('.active').classList.remove('active');
    option.classList.add('active');
  });
}); //Reset the quiz and return to the configtion

var resetQuiz = function resetQuiz() {
  resetTimer();
  correctAnswerCount = 0;
  questionIndexHistory.length = 0;
  configContainer.style.display = 'block';
  resultContainer.style.display = 'none';
};

renderQuestion();
nextQuestionBtn.addEventListener('click', renderQuestion);
document.querySelector('.try-again-btn').addEventListener('click', resetQuiz); //Start Quiz

document.querySelector('.start-quiz-btn').addEventListener('click', startQuiz);