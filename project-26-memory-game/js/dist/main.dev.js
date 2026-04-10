"use strict";

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance"); }

function _iterableToArray(iter) { if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) { for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) { arr2[i] = arr[i]; } return arr2; } }

// MEMORY-GAME
var moves = document.getElementById('moves-count');
var timeValue = document.getElementById('time');
var startButton = document.getElementById('start');
var stoptButton = document.getElementById('stop');
var gameContainer = document.querySelector('.game-container');
var result = document.getElementById('result');
var controls = document.querySelector('.controls-container');
var cards;
var interval;
var firstCard = false;
var secondeCard = false; //Items array

var items = [{
  name: 'bee',
  image: 'images/bee.png'
}, {
  name: 'crocodile',
  image: 'images/crocodile.png'
}, {
  name: 'macaw',
  image: 'images/macaw.png'
}, {
  name: 'gorilla',
  image: 'images/gorilla.png'
}, {
  name: 'tiger',
  image: 'images/tiger.png'
}, {
  name: 'monkey',
  image: 'images/monkey.png'
}, {
  name: 'chameleon',
  image: 'images/chameleon.png'
}, {
  name: 'piranha',
  image: 'images/piranha.png'
}, {
  name: 'anaconda',
  image: 'images/anaconda.png'
}, {
  name: 'sloth',
  image: 'images/sloth.png'
}, {
  name: 'cockatoo',
  image: 'images/cockatoo.png'
}, {
  name: 'toucan',
  image: 'images/toucan.png'
}]; // Initial Time

var seconds = 0;
var minutes = 0; // Initial moves and win count

var movesCount = 0;
var winCount = 0; // For Timer

var timerGenerator = function timerGenerator() {
  seconds += 1; // Minutes logic

  if (seconds === 60) {
    minutes += 1;
    seconds = 0;
  } // Format Time before displaying


  var secondsValue = seconds < 10 ? "0".concat(seconds) : seconds;
  var minutesValue = minutes < 10 ? "0".concat(minutes) : minutes;
  timeValue.innerHTML = "<span>Time: </span>".concat(minutesValue, ":").concat(secondsValue);
}; // For calculating moves


var movesCounter = function movesCounter() {
  movesCount += 1;
  moves.innerHTML = "<span>Moves:</span>".concat(movesCount);
}; // Pick random objects from the items array


var generateRandom = function generateRandom() {
  var size = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 4;
  // Temporary array
  var tempArray = [].concat(items); // Initializes carValues array

  var cardValues = []; // Size should be double (4 * 4 matrix)/2 since pairs of objects would exit

  size = size * size / 2; // Random object selection

  for (var i = 0; i < size; i++) {
    var randomIndex = Math.floor(Math.random() * tempArray.length);
    cardValues.push(tempArray[randomIndex]); // Once selected remove the object from temp array

    tempArray.splice(randomIndex, 1);
  }

  return cardValues;
};

var matrixGenerator = function matrixGenerator(cardValues) {
  var size = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 4;
  gameContainer.innerHTML = '';
  cardValues = [].concat(_toConsumableArray(cardValues), _toConsumableArray(cardValues)); // Sample shuffle

  cardValues.sort(function () {
    return Math.random() - 0.5;
  });

  for (var i = 0; i < size * size; i++) {
    /*
     Create Cards
     before => front side (contains question mark) 
     after => back side (contains actual image); 
     data-card-values is a custom attribute which 
     stores the names of the cards to match later|
    */
    gameContainer.innerHTML += "<div class=\"card-container\"data-card-value=\"".concat(cardValues[i].name, "\">\n        <div class=\"card-before\">\uD83D\uDE09</div>\n        <div class=\"card-after\">\n        <img src='").concat(cardValues[i].image, "' class='image'>\n        </div>\n    </div>");
  } // Grid


  gameContainer.style.gridTemplateColumns = "repeat(".concat(size, ",auto)"); // Cards

  cards = document.querySelectorAll('.card-container');
  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      //If selected card is not matched yet then only run (i.e already matched card when clicked would be ignored)
      if (!card.classList.contains('matched')) {
        // Filp the clicked card
        card.classList.add('flipped'); // if it is the firstcard (!firstCard since firstCard is initially false)

        if (!firstCard) {
          // So current card will becom firstcard
          firstCard = card; //  current cards value becomes firstcardvalue

          firstCardValue = card.getAttribute('data-card-value');
        } else {
          // Increment moves since user selected second card
          movesCounter(); // Second card and value

          secondeCard = card;
          var secondeCardValue = card.getAttribute('data-card-value');

          if (firstCardValue === secondeCardValue) {
            // If both cards match add matched class so these cards would beignored next time
            firstCard.classList.add('matched');
            secondeCard.classList.add('matched'); // Set firstCard to false since next card would be first now

            firstCard = false; // Win count increment as user found a correct match

            winCount += 1; // Check if winCount== half of card value

            if (winCount == Math.floor(cardValues.length / 2)) {
              result.innerHTML = "<h2>You Won\uD83C\uDFC5</h2><h4>moves: ".concat(movesCount, "</h4>");
              stopGame();
            }
          } else {
            // If the card dont match
            // Flip the cards back to normal
            var tempFirst = firstCard,
                tempSecond = secondeCard;
            firstCard = false;
            secondeCard = false;
            setTimeout(function () {
              tempFirst.classList.remove('flipped');
              tempSecond.classList.remove('flipped');
            }, 900);
          }
        }
      }
    });
  });
}; // Start Game


startButton.addEventListener('click', function () {
  movesCount = 0;
  seconds = 0;
  minutes = 0; // Controls and buttons visibility

  controls.classList.add('hide');
  stoptButton.classList.remove('hide');
  startButton.classList.add('hide'); // Start Timer

  interval = setInterval(timerGenerator, 1000); // Initial moves

  moves.innerHTML = "<span>Moves:</span> ".concat(movesCount);
  initializer();
}); // Stop Game

stoptButton.addEventListener('click', stopGame = function stopGame() {
  controls.classList.remove('hide');
  stoptButton.classList.add('hide');
  startButton.classList.remove('hide');
  clearInterval(interval);
}); // Initialize values and func calls

var initializer = function initializer() {
  result.innerText = '';
  winCount = 0;
  var cardValues = generateRandom();
  console.log(cardValues);
  matrixGenerator(cardValues);
};