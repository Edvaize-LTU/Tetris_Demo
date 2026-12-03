import { initNetwork, requestStartGame } from "./network.js";
import { initUI } from "./ui.js";
import { createBoard, renderBoard } from "./render.js";

const ROWS = 20;
const COLS = 10;

//Logical board representation initialization
const board = Array.from(
    { length: ROWS },
    () => Array(COLS).fill(0)
);

createBoard(ROWS, COLS);

board[5][4] = 1;
board[6][3] = 1;
board[6][4] = 1;
board[6][5] = 1;

renderBoard(board);
initNetwork();
initUI(() => {
    requestStartGame(1);
});