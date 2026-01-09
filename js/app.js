/*-------------------------------- Constants --------------------------------*/
const squareEls = document.getElementsByClassName("sqr")
const messageEl = document.getElementById("message")

/*---------------------------- Variables (state) ----------------------------*/

let board;
let turn;
let winner;
let tie;

/*------------------------ Cached Element References ------------------------*/



/*-------------------------------- Functions --------------------------------*/
function init(){
    console.log("Game Started!")

    board = ['', '','','','','','',''];
    turn = "x";
    winner=false;
    tie=false;
    render();
}

function render() {
    console.log("loading board:", board)
}
/*----------------------------- Event Listeners -----------------------------*/
window.addEventListener("looad", init)


//1) Define the required variables used to track the state of the game.

//2) Store cached element references.

//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//4) The state of the game should be rendered to the user.

//5) Define the required constants.

//6) Handle a player clicking a square with a `handleClick` function.

//7) Create Reset functionality.
