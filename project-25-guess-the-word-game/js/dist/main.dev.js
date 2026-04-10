"use strict";

// GUESS-THE-WORD-GAME
// Setting Game Name
var gameName = 'Guess The Word';
document.title = gameName;
document.querySelector('h1').innerHTML = gameName;
document.querySelector('footer').innerHTML = "".concat(gameName, " \u2014 Built with \u2764\uFE0F by Ahmed"); // Setting Game Options

var numbersOfTries = 6;
var numbersOfLetters = 6;
var currentTry = 1;
var numberOfHints = 2; // Manage Words

var wordToGuess = '';
var words = ['Create', 'Update', 'Delete', 'Master', 'Branch', 'Mainly', 'Farida', 'School'];
wordToGuess = words[Math.floor(Math.random() * words.length)].toLowerCase();
console.log(wordToGuess);
var messageArea = document.querySelector('.message'); // Manage Hints

document.querySelector('.hint span').innerHTML = numberOfHints;
var getHintButton = document.querySelector('.hint');
getHintButton.addEventListener('click', getHint);

function generateInput() {
  var inputContainer = document.querySelector('.inputs'); //Create Main Try Div

  for (var i = 1; i <= numbersOfTries; i++) {
    var tryDiv = document.createElement('div');
    tryDiv.classList.add("try-".concat(i));
    tryDiv.innerHTML = "<span>Try ".concat(i, "</span>");
    if (i !== 1) tryDiv.classList.add('disabled-inputs'); //Create Inputs

    for (var j = 1; j <= numbersOfLetters; j++) {
      var input = document.createElement('input');
      input.type = 'text';
      input.id = "guess-".concat(i, "-letter-").concat(j);
      input.setAttribute('maxlength', '1');
      tryDiv.appendChild(input);
    }

    inputContainer.appendChild(tryDiv);
  } // Focus On First Input In First Try Element


  inputContainer.children[0].children[1].focus(); // Disable All Inputs Except First One

  var inputsInDisabledDiv = document.querySelectorAll('.disabled-inputs input');
  inputsInDisabledDiv.forEach(function (input) {
    return input.disabled = true;
  }); // Convert Input To Uppercase

  var inputs = document.querySelectorAll('input');
  inputs.forEach(function (input, index) {
    input.addEventListener('input', function () {
      this.value = this.value.toUpperCase();
      var nextInput = inputs[index + 1];
      if (nextInput) nextInput.focus();
    });
    input.addEventListener('keydown', function (event) {
      var currentIndex = Array.from(inputs).indexOf(event.target);

      if (event.key === 'ArrowRight') {
        var nextInput = currentIndex + 1;
        if (nextInput < inputs.length) inputs[nextInput].focus();
      }

      if (event.key === 'ArrowLeft') {
        var prevInput = currentIndex - 1;
        if (prevInput >= 0) inputs[prevInput].focus();
      }
    });
  });
}

var guessButton = document.querySelector('.check');
guessButton.addEventListener('click', handleGuesses);

function handleGuesses() {
  var successGuess = true;
  console.log(wordToGuess);

  for (var i = 1; i <= numbersOfLetters; i++) {
    var inputField = document.querySelector("#guess-".concat(currentTry, "-letter-").concat(i));
    var letter = inputField.value.toLowerCase();
    var actualLetter = wordToGuess[i - 1]; // Game Logic

    if (letter === actualLetter) {
      // Letter Is Correct And In Place
      inputField.classList.add('yes-in-place');
    } else if (wordToGuess.includes(letter) && letter !== '') {
      // Letter Is Correct And Not In Place
      inputField.classList.add('not-in-place');
      successGuess = false;
    } else {
      inputField.classList.add('no');
      successGuess = false;
    }
  } // Check If User Win Or Lose


  if (successGuess) {
    messageArea.innerHTML = "You Win The Word Is <span>".concat(wordToGuess, "</span>");

    if (numberOfHints === 2) {
      messageArea.innerHTML = "\uD83C\uDF89 Congrats! You guessed the word: <span>".concat(wordToGuess, "</span>");
    } // Add Disabled Class On All Try Divs


    var allTries = document.querySelectorAll('.inputs div');
    allTries.forEach(function (tryDiv) {
      return tryDiv.classList.add('disabled-inputs');
    }); // Disable Guess Button

    guessButton.classList.add('disabled-inputs');
    getHintButton.classList.add('disabled-inputs');
  } else {
    document.querySelector(".try-".concat(currentTry)).classList.add('disabled-inputs');
    var currentTryInputs = document.querySelectorAll(".try-".concat(currentTry, " input"));
    currentTryInputs.forEach(function (input) {
      return input.disabled = true;
    });
    currentTry++;
    var nextTryInputs = document.querySelectorAll(".try-".concat(currentTry, " input"));
    nextTryInputs.forEach(function (input) {
      return input.disabled = false;
    });
    var el = document.querySelector(".try-".concat(currentTry));

    if (el) {
      document.querySelector(".try-".concat(currentTry)).classList.remove('disabled-inputs');
      el.children[1].focus();
    } else {
      // Disable Guess Button
      guessButton.classList.add('disabled-inputs');
      getHintButton.classList.add('disabled-inputs');
      messageArea.innerHTML = "You Lose The Word Is <span>".concat(wordToGuess, "</span>");
    }
  }
}

function getHint() {
  if (numberOfHints > 0) {
    numberOfHints--;
    document.querySelector('.hint span').innerHTML = numberOfHints;
  }

  if (numberOfHints === 0) {
    // getHintButton.disabled = true;
    getHintButton.classList.add('disabled-inputs');
  }

  var enabledInputs = document.querySelectorAll('input:not([disabled])'); // console.log(enabledInputs);

  var emptyEnabledInputs = Array.from(enabledInputs).filter(function (input) {
    return input.value === '';
  }); // console.log(emptyEnabledInputs.length);

  if (emptyEnabledInputs.length > 0) {
    var randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length);
    var randomInput = emptyEnabledInputs[randomIndex];
    var indexToFill = Array.from(enabledInputs).indexOf(randomInput); // console.log(randomIndex);
    // console.log(randomInput);
    // console.log(indexToFill);

    if (indexToFill !== -1) {
      randomInput.value = wordToGuess[indexToFill].toUpperCase();
    }
  }
}

function handleBackspace(event) {
  if (event.key === 'Backspace') {
    var inputs = document.querySelectorAll('input:not([disabled])');
    var currentIndex = Array.from(inputs).indexOf(document.activeElement); // console.log(currentIndex);

    if (currentIndex > 0) {
      var currentInput = inputs[currentIndex];
      var prevInput = inputs[currentIndex - 1];
      currentInput.value = '';
      prevInput.value = '';
      prevInput.focus();
    }
  }
}

document.addEventListener('keydown', handleBackspace);

window.onload = function () {
  generateInput();
};