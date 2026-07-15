const boardEl = document.getElementById("board");
const restartBtn = document.getElementById("restartBtn");
const newRoundBtn = document.getElementById("newRoundBtn");
const statusPill = document.getElementById("statusPill");
const playerWinsEl = document.getElementById("playerWins");
const aiWinsEl = document.getElementById("aiWins");
const drawsEl = document.getElementById("draws");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let scores = { X: 0, O: 0, draw: 0 };

function renderBoard() {
  boardEl.innerHTML = "";
  board.forEach((value, index) => {
    const cell = document.createElement("button");
    cell.className = `cell ${value ? value.toLowerCase() : ""}`;
    cell.textContent = value;
    cell.disabled = !gameActive || value !== "";
    cell.addEventListener("click", () => makeMove(index));
    boardEl.appendChild(cell);
  });
}

function makeMove(index) {
  if (!gameActive || board[index] !== "") return;

  board[index] = "X";
  renderBoard();

  const winner = getWinner(board);
  if (winner === "X") {
    scores.X += 1;
    playerWinsEl.textContent = scores.X;
    statusPill.textContent = "🏆 You win this round";
    gameActive = false;
    return;
  }

  if (isDraw(board)) {
    scores.draw += 1;
    drawsEl.textContent = scores.draw;
    statusPill.textContent = "🤝 It’s a draw";
    gameActive = false;
    return;
  }

  statusPill.textContent = "🤖 AI is thinking...";

  setTimeout(() => {
    const aiMove = getBestMove(board, "O", "X");
    if (aiMove !== null) {
      board[aiMove] = "O";
      renderBoard();
    }

    const aiWinner = getWinner(board);
    if (aiWinner === "O") {
      scores.O += 1;
      aiWinsEl.textContent = scores.O;
      statusPill.textContent = "🤖 AI wins this round";
      gameActive = false;
      return;
    }

    if (isDraw(board)) {
      scores.draw += 1;
      drawsEl.textContent = scores.draw;
      statusPill.textContent = "🤝 It’s a draw";
      gameActive = false;
      return;
    }

    statusPill.textContent = "🎮 Your turn";
  }, 250);
}

function getBestMove(currentBoard, aiSymbol, humanSymbol) {
  let bestScore = -Infinity;
  let bestMove = null;

  for (let i = 0; i < currentBoard.length; i++) {
    if (currentBoard[i] === "") {
      currentBoard[i] = aiSymbol;
      const score = minimax(currentBoard, false, aiSymbol, humanSymbol);
      currentBoard[i] = "";

      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }

  return bestMove;
}

function minimax(currentBoard, isMaximizing, aiSymbol, humanSymbol) {
  const winner = getWinner(currentBoard);
  if (winner === aiSymbol) return 1;
  if (winner === humanSymbol) return -1;
  if (isDraw(currentBoard)) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < currentBoard.length; i++) {
      if (currentBoard[i] === "") {
        currentBoard[i] = aiSymbol;
        const score = minimax(currentBoard, false, aiSymbol, humanSymbol);
        currentBoard[i] = "";
        bestScore = Math.max(bestScore, score);
      }
    }
    return bestScore;
  }

  let bestScore = Infinity;
  for (let i = 0; i < currentBoard.length; i++) {
    if (currentBoard[i] === "") {
      currentBoard[i] = humanSymbol;
      const score = minimax(currentBoard, true, aiSymbol, humanSymbol);
      currentBoard[i] = "";
      bestScore = Math.min(bestScore, score);
    }
  }
  return bestScore;
}

function getWinner(currentBoard) {
  const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  for (const [a, b, c] of winningLines) {
    if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
      return currentBoard[a];
    }
  }
  return null;
}

function isDraw(currentBoard) {
  return currentBoard.every((cell) => cell !== "") && getWinner(currentBoard) === null;
}

function restartGame() {
  board = Array(9).fill("");
  gameActive = true;
  statusPill.textContent = "🎮 Your turn";
  renderBoard();
}

restartBtn.addEventListener("click", restartGame);
newRoundBtn.addEventListener("click", () => {
  board = Array(9).fill("");
  gameActive = true;
  statusPill.textContent = "🎮 Your turn";
  renderBoard();
});

renderBoard();
