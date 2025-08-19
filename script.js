const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("statusText");
const restartBtn = document.getElementById("restartBtn");
const modeSelect = document.getElementById("mode");

let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;
let mode = "pvp"; // default: Player vs Player

// Winning conditions (rows, cols, diagonals)
const winConditions = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

initializeGame();

function initializeGame() {
  cells.forEach(cell => cell.addEventListener("click", cellClicked));
  restartBtn.addEventListener("click", restartGame);
  modeSelect.addEventListener("change", changeMode);
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
  running = true;
}

function changeMode() {
  mode = modeSelect.value;
  restartGame();
}

function cellClicked() {
  const index = this.dataset.index;
  if (options[index] !== "" || !running) return;

  updateCell(this, index);
  checkWinner();

  // If AI mode and it's AI's turn (O), make AI move
  if (mode === "ai" && running && currentPlayer === "O") {
    setTimeout(aiMove, 500); // slight delay for realism
  }
}

function updateCell(cell, index) {
  options[index] = currentPlayer;
  cell.textContent = currentPlayer;
}

function changePlayer() {
  currentPlayer = (currentPlayer === "X") ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
  let roundWon = false;

  for (let condition of winConditions) {
    const [a, b, c] = condition;
    if (options[a] && options[a] === options[b] && options[a] === options[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
    running = false;
  } else if (!options.includes("")) {
    statusText.textContent = "😲 It's a Draw!";
    running = false;
  } else {
    changePlayer();
  }
}

function restartGame() {
  currentPlayer = "X";
  options = ["", "", "", "", "", "", "", "", ""];
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
  cells.forEach(cell => cell.textContent = "");
  running = true;
}

function aiMove() {
  // Pick a random empty cell
  let available = [];
  options.forEach((val, idx) => {
    if (val === "") available.push(idx);
  });

  if (available.length === 0) return;

  let randomIndex = available[Math.floor(Math.random() * available.length)];
  options[randomIndex] = currentPlayer;
  cells[randomIndex].textContent = currentPlayer;

  checkWinner();
}
