// Button, images & result text
const btn = document.getElementById('dice-btn');
const diceImgs = document.querySelectorAll('.img-dice');
const resultH1 = document.querySelector('.head');

// Dice image names (exactly as you have them)
const diceFiles = [
  "Dice-1.svg.png",
  "Dice-2.png",
  "Dice-3a.png",
  "Dice-4.png",
  "Dice-5.svg.png",
  "Dice-6a.svg.png"
];

function rollDie() {
  return Math.floor(Math.random() * 6); // 0–5
}

function dicegame() {
  const randomDice1 = rollDie();
  const randomDice2 = rollDie();

  // Update images
  diceImgs[0].setAttribute('src', `img/${diceFiles[randomDice1]}`);
  diceImgs[1].setAttribute('src', `img/${diceFiles[randomDice2]}`);

  // Decide winner
  if (randomDice1 > randomDice2) {
    resultH1.textContent = 'Player 1 wins!';
  } else if (randomDice1 < randomDice2) {
    resultH1.textContent = 'Player 2 wins!';
  } else {
    resultH1.textContent = 'Match Draw!';
  }

  btn.textContent = 'Play Again!';
}

// Attach event
btn.addEventListener('click', dicegame);
