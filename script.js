/**
 * tic tac toe ai using minimax
 * features:
 * - alternate round starters (human/AI)
 * - 0.5s AI thinking delay
 * - cell colors: blue = human, red = AI
 * - timer & scoring
 */

let board = ['', '', '', '', '', '', '', '', ''];
const HUMAN = 'X';
const AI = 'O';

const WIN_COMBOS = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

let timeLeft = 60;
let humanScore = 0;
let aiScore = 0;
let gameOver = false;
let turn = 'human'; // current turn inside round
let round = 1;      // round counter

// ---------- HUMAN CLICK ----------
function humanTurn(index) {
    if (turn !== 'human' || board[index] !== '' || gameOver) return;

    board[index] = HUMAN;
    updateUI();

    let winner = checkWinner(board);
    if (winner) handleResult(winner);
    else {
        turn = 'ai';
        statusText("AI is thinking...");
        setTimeout(() => {
            aiTurn();
        }, 500); // AI delay 0.5s
    }
}

// ---------- AI MOVE ----------
function aiTurn() {
    if (turn !== 'ai' || gameOver) return;

    let bestScore = -Infinity;
    let move = -1;

    for (let i = 0; i < 9; i++) {
        if (board[i] === '') {
            board[i] = AI;
            let score = minimax(board, 0, false);
            board[i] = '';
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }

    board[move] = AI;
    updateUI();

    let winner = checkWinner(board);
    if (winner) handleResult(winner);
    else {
        turn = 'human';
        statusText("Your Turn (X)");
    }
}

// ---------- MINIMAX ----------
function minimax(currBoard, depth, isMax) {
    let result = checkWinner(currBoard);

    if (result === AI) return 10 - depth;
    if (result === HUMAN) return depth - 10;
    if (!currBoard.includes('')) return 0;

    if (isMax) {
        let best = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (currBoard[i] === '') {
                currBoard[i] = AI;
                best = Math.max(best, minimax(currBoard, depth + 1, false));
                currBoard[i] = '';
            }
        }
        return best;
    } else {
        let best = Infinity;
        for (let i = 0; i < 9; i++) {
            if (currBoard[i] === '') {
                currBoard[i] = HUMAN;
                best = Math.min(best, minimax(currBoard, depth + 1, true));
                currBoard[i] = '';
            }
        }
        return best;
    }
}

// ---------- HANDLE RESULTS ----------
function handleResult(winner) {
    if (winner === HUMAN) {
        humanScore += 10;
        statusText("You Win! +10");
    } else if (winner === AI) {
        aiScore += 10;
        statusText("AI Wins! +10");
    } else {
        humanScore += 1;
        aiScore += 1;
        statusText("Draw! +1 each");
    }

    updateScore();
    setTimeout(resetRound, 800);
}

// ---------- CHECK WINNER ----------
function checkWinner(b) {
    for (let c of WIN_COMBOS) {
        if (b[c[0]] && b[c[0]] === b[c[1]] && b[c[0]] === b[c[2]])
            return b[c[0]];
    }
    return b.includes('') ? null : 'draw';
}

// ---------- UPDATE UI ----------
function updateUI() {
    board.forEach((v, i) => {
        const cell = document.getElementById(i);
        cell.innerText = v;
        if (v === HUMAN) cell.style.color = 'blue';
        else if (v === AI) cell.style.color = 'red';
        else cell.style.color = 'black';
    });
}

// ---------- UPDATE SCORE ----------
function updateScore() {
    document.getElementById("score").innerText =
        `Human: ${humanScore} | AI: ${aiScore}`;
}

// ---------- STATUS ----------
function statusText(msg) {
    document.getElementById("status").innerText = msg;
}

// ---------- TIMER ----------
function startTimer() {
    const t = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(t);
            gameOver = true;
            endGame();
        } else {
            document.getElementById("timer").innerText =
                "Time Left: " + timeLeft + "s";
            timeLeft--;
        }
    }, 1000);
}

// ---------- RESET ROUND ----------
function resetRound() {
    board = ['', '', '', '', '', '', '', '', ''];
    updateUI();

    round++; // next round

    if (!gameOver) {
        // odd round = human starts, even round = AI starts
        if (round % 2 === 1) {
            turn = 'human';
            statusText("Your Turn (X)");
        } else {
            turn = 'ai';
            statusText("AI is thinking...");
            setTimeout(() => {
                aiTurn();
            }, 500);
        }
    }
}

// ---------- RESET GAME ----------
function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    timeLeft = 60;
    humanScore = 0;
    aiScore = 0;
    gameOver = false;
    round = 1;
    turn = 'human';

    updateUI();
    updateScore();

    // first move depends on round
    if (round % 2 === 0) {
        turn = 'ai';
        statusText("AI is thinking...");
        setTimeout(() => {
            aiTurn();
        }, 500);
    } else {
        turn = 'human';
        statusText("Your Turn (X)");
    }

    startTimer();
}

// ---------- END GAME ----------
function endGame() {
    if (humanScore > aiScore)
        statusText("Game Over! You Win 🎉");
    else if (aiScore > humanScore)
        statusText("Game Over! AI Wins 🤖");
    else
        statusText("Game Over! Draw 🤝");
}

// start game
startTimer();
updateScore();
