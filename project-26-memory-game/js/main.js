// MEMORY-GAME

const moves = document.getElementById('moves-count');
const timeValue = document.getElementById('time');
const startButton = document.getElementById('start');
const stoptButton = document.getElementById('stop');
const gameContainer = document.querySelector('.game-container');
const result = document.getElementById('result');
const controls = document.querySelector('.controls-container');

let cards;
let interval;
let firstCard = false;
let secondeCard = false;

//Items array

const items = [
  { name: 'bee', image: 'images/bee.png' },
  { name: 'crocodile', image: 'images/crocodile.png' },
  { name: 'macaw', image: 'images/macaw.png' },
  { name: 'gorilla', image: 'images/gorilla.png' },
  { name: 'tiger', image: 'images/tiger.png' },
  { name: 'monkey', image: 'images/monkey.png' },
  { name: 'chameleon', image: 'images/chameleon.png' },
  { name: 'piranha', image: 'images/piranha.png' },
  { name: 'anaconda', image: 'images/anaconda.png' },
  { name: 'sloth', image: 'images/sloth.png' },
  { name: 'cockatoo', image: 'images/cockatoo.png' },
  { name: 'toucan', image: 'images/toucan.png' },
];

// Initial Time
let seconds = 0;
let minutes = 0;

// Initial moves and win count
let movesCount = 0;
let winCount = 0;

// For Timer

const timerGenerator = () => {
  seconds += 1;
  // Minutes logic
  if (seconds === 60) {
    minutes += 1;
    seconds = 0;
  }
  // Format Time before displaying
  let secondsValue = seconds < 10 ? `0${seconds}` : seconds;
  let minutesValue = minutes < 10 ? `0${minutes}` : minutes;
  timeValue.innerHTML = `<span>Time: </span>${minutesValue}:${secondsValue}`;
};

// For calculating moves
const movesCounter = () => {
  movesCount += 1;
  moves.innerHTML = `<span>Moves:</span>${movesCount}`;
};

// Pick random objects from the items array
const generateRandom = (size = 4) => {
  // Temporary array
  let tempArray = [...items];
  // Initializes carValues array
  let cardValues = [];
  // Size should be double (4 * 4 matrix)/2 since pairs of objects would exit
  size = (size * size) / 2;
  // Random object selection
  for (let i = 0; i < size; i++) {
    const randomIndex = Math.floor(Math.random() * tempArray.length);
    cardValues.push(tempArray[randomIndex]);
    // Once selected remove the object from temp array
    tempArray.splice(randomIndex, 1);
  }
  return cardValues;
};

const matrixGenerator = (cardValues, size = 4) => {
  gameContainer.innerHTML = '';
  cardValues = [...cardValues, ...cardValues];

  // Sample shuffle
  cardValues.sort(() => Math.random() - 0.5);
  for (let i = 0; i < size * size; i++) {
    /*
     Create Cards
     before => front side (contains question mark) 
     after => back side (contains actual image); 
     data-card-values is a custom attribute which 
     stores the names of the cards to match later|
    */
    gameContainer.innerHTML += `<div class="card-container"data-card-value="${cardValues[i].name}">
        <div class="card-before">😉</div>
        <div class="card-after">
        <img src='${cardValues[i].image}' class='image'>
        </div>
    </div>`;
  }
  // Grid
  gameContainer.style.gridTemplateColumns = `repeat(${size},auto)`;

  // Cards
  cards = document.querySelectorAll('.card-container');
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      //If selected card is not matched yet then only run (i.e already matched card when clicked would be ignored)
      if (!card.classList.contains('matched')) {
        // Filp the clicked card
        card.classList.add('flipped');
        // if it is the firstcard (!firstCard since firstCard is initially false)
        if (!firstCard) {
          // So current card will becom firstcard
          firstCard = card;
          //  current cards value becomes firstcardvalue
          firstCardValue = card.getAttribute('data-card-value');
        } else {
          // Increment moves since user selected second card
          movesCounter();
          // Second card and value
          secondeCard = card;
          let secondeCardValue = card.getAttribute('data-card-value');
          if (firstCardValue === secondeCardValue) {
            // If both cards match add matched class so these cards would beignored next time
            firstCard.classList.add('matched');
            secondeCard.classList.add('matched');
            // Set firstCard to false since next card would be first now
            firstCard = false;
            // Win count increment as user found a correct match
            winCount += 1;
            // Check if winCount== half of card value
            if (winCount == Math.floor(cardValues.length / 2)) {
              result.innerHTML = `<h2>You Won🏅</h2><h4>moves: ${movesCount}</h4>`;
              stopGame();
            }
          } else {
            // If the card dont match
            // Flip the cards back to normal
            let [tempFirst, tempSecond] = [firstCard, secondeCard];
            firstCard = false;
            secondeCard = false;
            setTimeout(() => {
              tempFirst.classList.remove('flipped');
              tempSecond.classList.remove('flipped');
            }, 900);
          }
        }
      }
    });
  });
};

// Start Game
startButton.addEventListener('click', () => {
  movesCount = 0;
  seconds = 0;
  minutes = 0;
  // Controls and buttons visibility
  controls.classList.add('hide');
  stoptButton.classList.remove('hide');
  startButton.classList.add('hide');
  // Start Timer
  interval = setInterval(timerGenerator, 1000);
  // Initial moves
  moves.innerHTML = `<span>Moves:</span> ${movesCount}`;
  initializer();
});

// Stop Game
stoptButton.addEventListener(
  'click',
  (stopGame = () => {
    controls.classList.remove('hide');
    stoptButton.classList.add('hide');
    startButton.classList.remove('hide');
    clearInterval(interval);
  })
);

// Initialize values and func calls
const initializer = () => {
  result.innerText = '';
  winCount = 0;
  let cardValues = generateRandom();
  console.log(cardValues);
  matrixGenerator(cardValues);
};
