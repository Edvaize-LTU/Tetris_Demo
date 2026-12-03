const ROWS = 20;
const COLS = 10;

const boardElement = document.getElementById("board");

//Logical board representation initialization
const board = Array.from(
    { length: ROWS },
    () => Array(COLS).fill(0)
);

//Create the HTML elements for the board
function createBoard() {
    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            const cell = document.createElement("div");

            cell.classList.add("cell");

            boardElement.appendChild(cell);
        }
    }
}

//Render the board according to the logical board
function renderBoard() {
    const boardCells = boardElement.children;
    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            const cell = boardCells[row*COLS+col];
            cell.classList.toggle("filled", board[row][col] === 1);
        }
    }
}

createBoard();

board[5][4] = 1;
board[6][3] = 1;
board[6][4] = 1;
board[6][5] = 1;

renderBoard();