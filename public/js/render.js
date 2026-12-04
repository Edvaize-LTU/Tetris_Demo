const { PieceType } = require("./pieces.js");

const boardElement = document.getElementById("board");

//Create the HTML elements for the board
export function createBoard(rows, cols) {
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const cell = document.createElement("div");

            cell.classList.add("cell");
            cell.dataset.type = PieceType.EMPTY; // Initialize with empty type

            boardElement.appendChild(cell);
        }
    }
}

//Render the board according to the logical board
export function renderBoard(board) {
    const boardCells = boardElement.children;
    const rows = board.length;
    const cols = board[0].length;

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const cell = boardCells[row*cols+col];
            cell.dataset.type = board[row][col];
        }
    }
}