import { initNetwork, requestStartGame } from "./network.js";
import { initUI } from "./ui.js";
import { createBoard, renderBoard } from "./render.js";

const ROWS = 20;
const COLS = 10;

createBoard(ROWS, COLS);

initNetwork((board) => {
    renderBoard(board);
});

initUI(() => {
    requestStartGame(1);
});