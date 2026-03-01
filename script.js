const board = document.getElementById("board");
const startBtn = document.getElementById("startBtn");
const timeDisplay = document.getElementById("time");
const historyBody = document.getElementById("historyBody");

let tiles = [];
let emptyIndex = 11; // 12 ô -> index cuối là 11
let timer;
let seconds = 0;
let moveCount = 0;
let playing = false;
let gameCount = 0;

const ROWS = 3;
const COLS = 4;
const TOTAL = ROWS * COLS;

function initBoard() {
  tiles = [...Array(TOTAL - 1).keys()].map(n => n + 1);
  tiles.push("");
  emptyIndex = TOTAL - 1;
  moveCount = 0;
  render();
}

function render() {
  board.innerHTML = "";
  tiles.forEach((num) => {
    const div = document.createElement("div");
    div.classList.add("tile");

    if (num === "") {
      div.classList.add("empty");
    } else {
      div.textContent = num;
      div.classList.add("color" + ((num % 11) + 1));
    }

    board.appendChild(div);
  });
}

function shuffle() {
  for (let i = 0; i < 100; i++) {
    const moves = getValidMoves();
    const rand = moves[Math.floor(Math.random() * moves.length)];
    move(rand);
  }
  moveCount = 0;
}

function getValidMoves() {
  const moves = [];
  const row = Math.floor(emptyIndex / COLS);
  const col = emptyIndex % COLS;

  if (row > 0) moves.push(-COLS);
  if (row < ROWS - 1) moves.push(COLS);
  if (col > 0) moves.push(-1);
  if (col < COLS - 1) moves.push(1);

  return moves;
}

function move(direction) {
  const newIndex = emptyIndex + direction;
  if (newIndex < 0 || newIndex >= TOTAL) return;

  [tiles[emptyIndex], tiles[newIndex]] =
    [tiles[newIndex], tiles[emptyIndex]];

  emptyIndex = newIndex;
  render();
}

document.addEventListener("keydown", function(e) {
  if (!playing) return;

  const row = Math.floor(emptyIndex / COLS);
  const col = emptyIndex % COLS;

  if ((e.key === "ArrowUp" || e.key === "w") && row < ROWS - 1) {
    move(COLS); moveCount++;
  }
  else if ((e.key === "ArrowDown" || e.key === "s") && row > 0) {
    move(-COLS); moveCount++;
  }
  else if ((e.key === "ArrowLeft" || e.key === "a") && col < COLS - 1) {
    move(1); moveCount++;
  }
  else if ((e.key === "ArrowRight" || e.key === "d") && col > 0) {
    move(-1); moveCount++;
  }

  checkWin();
});

function startTimer() {
  seconds = 0;
  clearInterval(timer);
  timer = setInterval(() => {
    seconds++;
    let min = String(Math.floor(seconds / 60)).padStart(2, "0");
    let sec = String(seconds % 60).padStart(2, "0");
    timeDisplay.textContent = `${min}:${sec}`;
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
}

function checkWin() {
  for (let i = 0; i < TOTAL - 1; i++) {
    if (tiles[i] !== i + 1) return;
  }

  stopTimer();
  playing = false;
  alert("YOU WIN!");

  gameCount++;
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${gameCount}</td>
    <td>${moveCount}</td>
    <td>${timeDisplay.textContent}</td>
  `;
  historyBody.appendChild(row);

  startBtn.textContent = "Chơi lại";
}

startBtn.addEventListener("click", () => {
  if (!playing) {
    initBoard();
    shuffle();
    startTimer();
    playing = true;
    startBtn.textContent = "Kết thúc";
  } else {
    stopTimer();
    playing = false;
    startBtn.textContent = "Bắt đầu";
    initBoard();
  }
});

initBoard();