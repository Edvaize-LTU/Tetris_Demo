const ROWS = 20;
const COLS = 10;

const boardELement = document.getElementById("board");

function createBoard() {
    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            const cell = document.createElement("div");

            cell.classList.add("cell");

            boardELement.appendChild(cell);
        }
    }
}

createBoard();