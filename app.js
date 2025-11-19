var player1 = true;

const player1Area = document.querySelector("left");
const player2Area = document.querySelector("right");

const diceimg = document.getElementById("dice");
const Palyer1currentscore = document.querySelector("#Palyer1currentscore");
const Palyer2currentscore = document.querySelector("#Palyer2currentscore");

const Palyer1score = document.querySelector("#scroe1");
const Palyer2score = document.querySelector("#scroe2");

let currentScore = 0;

function rolldicehendler() {
  const randomNumber = Math.ceil(Math.random() * 6);
  diceimg.src = `assets/${randomNumber}.webp.webp`;

  if (randomNumber === 1) {
    currentScore = 0;

    if (player1) {
      Palyer1currentscore.textContent = currentScore;
      player1 = false;
    } else {
      Palyer2currentscore.textContent = currentScore;
      player1 = true;
    }

    player1Area.classList.toggle("active");
    player2Area.classList.toggle("active");
    return;
  }

  currentScore += randomNumber;

  if (player1) {
    Palyer1currentscore.textContent = currentScore;
  } else {
    Palyer2currentscore.textContent = currentScore;
  }

  console.log(randomNumber, "chal rha ha");
}

let totalPalyer1score = 0;
let totalPalyer2score = 0;
function holdicehendler() {
  if (player1) {
    totalPalyer1score += currentScore;
    Palyer1score.textContent = totalPalyer1score;
    currentScore = 0;
    Palyer1currentscore.textContent = 0;
    player1 = false;
  } else {
    totalPalyer2score += currentScore;
    Palyer2score.textContent = totalPalyer2score;
    currentScore = 0;
    Palyer2currentscore.textContent = 0;
    player1 = true;
  }

  player1Area.classList.toggle("active");
  player2Area.classList.toggle("active");
}
