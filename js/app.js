/*-------------------------------- Constants --------------------------------*/
const squareEls = document.querySelectorAll(".sqr")
const messageEl = document.getElementById("message")

/*---------------------------- Variables (state) ----------------------------*/

let board;
let turn;
let winner;
let tie;


/*-------------------------------- Functions --------------------------------*/
function init() {
    console.log("Game Started!")

    board = ['', '', '', '', '', '', '', '', ''];
    turn = "X";
    winner = false;
    tie = false;
    render();
}



function render() {
    updateBoard();
    updateMessage();
}

function switchPlayerTurn() {
    if (winner) return;
    turn = turn === "X" ? "O" : "X";
}
function placePiece(index) {
    board[index] = turn;
}
function handleClick(evt) {
    const index = Number(evt.target.id);

    if (board[index] !== "" || winner || tie) return;

    placePiece(index)
    checkForWinner();

    checkForTie();
    render();
    if (!winner && !tie) switchPlayerTurn();
}
function updateBoard() {
    board.forEach((cell, index) => {
        squareEls[index].textContent = cell;
    });
}

function checkForWinner() {
    const winningCombos = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    winningCombos.forEach(combo => {
        const [a, b, c] = combo;
        if (
            board[a] !== '' &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            winner = true;
        }
    });
}

function checkForTie() {
    if (winner) return;
    if (!board.includes('')) {
        tie = true;
    }
}
function updateMessage() {
    if (!winner && !tie) {
        messageEl.textContent = `it's ${turn}'s turn`;
    }
    else if (!winner && tie) {
        messageEl.textContent = `It's a Tie`;
    }
    else {
        messageEl.textContent = `Congratulations! ${turn} Won!`;
    }

}

/*----------------------------- Event Listeners -----------------------------*/

window.addEventListener("load", init)

squareEls.forEach(square => {
    square.addEventListener("click", handleClick);
});





//1) Define the required variables used to track the state of the game.

//2) Store cached element references.

//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//4) The state of the game should be rendered to the user.

//5) Define the required constants.

//6) Handle a player clicking a square with a `handleClick` function.

//7) Create Reset functionality.
