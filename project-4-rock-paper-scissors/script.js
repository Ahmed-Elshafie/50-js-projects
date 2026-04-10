// ROCK-PAPER-Scissors

const choices = ['rock', 'paper', 'scissors'];

const playerDisplay = document.getElementById('playerDisplay');
const computerDisplay = document.getElementById('computerDisplay');
const resultrDisplay = document.getElementById('resultrDisplay');
const playerScoreDisplay = document.getElementById('playerScoreDisplay');
const computerScoreDisplay = document.getElementById('computerScoreDisplay');

let playerrScore = 0;
let computerScore = 0;

function playGame(playerChoise) {
  const computerChoise = choices[Math.floor(Math.random() * 3)];
  let result = '';
  if (playerChoise === computerChoise) {
    result = "IT'S A TIE!";
  } else {
    switch (playerChoise) {
      case 'rock':
        result = computerChoise === 'scissors' ? 'YOU WIN!' : 'YOU LOSE!';
        break;
      case 'paper':
        result = computerChoise === 'rock' ? 'YOU WIN!' : 'YOU LOSE!';
        break;
      case 'scissors':
        result = computerChoise === 'paper' ? 'YOU WIN!' : 'YOU LOSE!';
        break;
    }
  }

  playerDisplay.textContent = `PLAYER: ${playerChoise}`;
  computerDisplay.textContent = `COMPUTER: ${computerChoise}`;
  resultrDisplay.textContent = result;

  resultrDisplay.classList.remove('greenText', 'redText');

  switch (result) {
    case 'YOU WIN!':
      resultrDisplay.classList.add('greenText');
      playerrScore++;
      playerScoreDisplay.textContent = playerrScore;
      break;
    case 'YOU LOSE!':
      resultrDisplay.classList.add('redText');
      computerScore++;
      computerScoreDisplay.textContent = computerScore;
      break;
  }
}
