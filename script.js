const board = document.getElementById('board');
const statusText = document.getElementById('status');
const scoresText = document.getElementById('scores');
let currentPlayer, player1, player2, size, cells, gameActive;
let scoreP1 = 0, scoreP2 = 0, scoreDraw = 0;

const tokens = ["X","O","😀","😎","❤️","💎","🌟","🔥","🍕","🎵"];

function buildGallery(id, player) {
  const gallery = document.getElementById(id);
  gallery.innerHTML = '';
  tokens.forEach(token => {
    if (player === 2 && token === player1) return; 
    const div = document.createElement('div');
    div.classList.add('token');
    div.textContent = token;
    div.addEventListener('click', () => selectToken(div, player));
    gallery.appendChild(div);
  });
}
function selectToken(element, player) {
  const gallery = element.parentElement;
  [...gallery.children].forEach(child => child.classList.remove('selected'));
  element.classList.add('selected');
  if (player === 1) {
    player1 = element.textContent;
    buildGallery("gallery2", 2);
  } else {
    player2 = element.textContent;
  }
}
function startGame() {
  size = parseInt(document.getElementById('boardSize').value);
  if (!player1 || !player2) {
    alert("Please select tokens for both players!");
    return;
  }
  currentPlayer = player1;
  createBoard(size);
  updateStatus();
  updateScores();
}
function createBoard(n) {
  board.style.gridTemplateColumns = `repeat(${n}, 80px)`;
  board.style.gridTemplateRows = `repeat(${n}, 80px)`;
  board.innerHTML = '';
  cells = Array(n*n).fill(null);
  gameActive = true;
  for (let i = 0; i < n*n; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', handleClick);
    board.appendChild(cell);
  }
}
function handleClick(e) {
  const index = e.target.dataset.index;
  if (!gameActive || cells[index]) return;
  cells[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add('taken');
  if (checkWinner()) {
    statusText.textContent = `${currentPlayer} Wins! 🎊`;
    if (currentPlayer === player1) scoreP1++;
    else scoreP2++;
    updateScores();
    launchWinEffect(currentPlayer);
    gameActive = false;
    return;
  }
  if (cells.every(cell => cell)) {
    statusText.textContent = "It's a Draw! 🤝";
    scoreDraw++;
    updateScores();
    gameActive = false;
    return;
  }
  currentPlayer = currentPlayer === player1 ? player2 : player1;
  updateStatus();
}
function checkWinner() {
  for (let r = 0; r < size; r++) {
    const row = [];
    for (let c = 0; c < size; c++) row.push(cells[r*size+c]);
    if (row.every(cell => cell && cell === row[0])) return true;
  }
  for (let c = 0; c < size; c++) {
    const col = [];
    for (let r = 0; r < size; r++) col.push(cells[r*size+c]);
    if (col.every(cell => cell && cell === col[0])) return true;
  }
  const d1 = [];
  for (let i = 0; i < size; i++) d1.push(cells[i*size+i]);
  if (d1.every(cell => cell && cell === d1[0])) return true;
  const d2 = [];
  for (let i = 0; i < size; i++) d2.push(cells[i*size+(size-i-1)]);
  if (d2.every(cell => cell && cell === d2[0])) return true;

  return false;
}
function resetGame() {
  createBoard(size);
  currentPlayer = player1;
  updateStatus();
}
function resetScores() {
  scoreP1 = 0;
  scoreP2 = 0;
  scoreDraw = 0;
  updateScores();
}
function updateStatus() {
  if (gameActive) {
    if (currentPlayer === player1) {
      statusText.textContent = "Player 1's Turn (" + player1 + ")";
    } else {
      statusText.textContent = "Player 2's Turn (" + player2 + ")";
    }
  }
}
function updateScores() {
  scoresText.textContent = 
    "Player 1 (" + player1 + "): " + scoreP1 + " | " +
    "Player 2 (" + player2 + "): " + scoreP2 + " | " +
    "Draws: " + scoreDraw;
}
function launchWinEffect(token) {
  const effects = {
    "😀": "😀",
    "😎": "😎",
    "❤️": "❤️",
    "💎": "💎",
    "🌟": "✨",
    "🔥": "🔥",
    "🍕": "🍕",
    "🎵": "🎵",
    "X": "❌",
    "O": "⭕"
  };
  const symbol = effects[token] || "🎉";
  const duration = 3000;
  const end = Date.now() + duration;
  (function frame() {
    const elem = document.createElement('div');
    elem.textContent = symbol;
    elem.classList.add('effect');
    elem.style.left = Math.random() * board.offsetWidth + "px";
    elem.style.top = Math.random() * board.offsetHeight + "px";
    board.appendChild(elem);
    setTimeout(() => elem.remove(), 2000);
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}
buildGallery("gallery1", 1);
buildGallery("gallery2", 2);
size = 3;
createBoard(size);
document.getElementById('boardSize').addEventListener('input', (e) => {
  size = parseInt(e.target.value);
  createBoard(size);
});
