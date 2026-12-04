import { initNetwork, requestStartGame, requestCellClick } from "./network.js";
import { initUI } from "./ui.js";
import { createBoard, renderBoard } from "./render.js";
import { initInput } from "./input.js";

const ROWS = 20;
const COLS = 10;

createBoard(ROWS, COLS);

initNetwork((board) => {
    renderBoard(board);
});

initUI(() => {
    requestStartGame(1);
});

initInput((row, col) => {
    console.log("Cell clicked:", { row, col });
    requestCellClick(row, col);
});