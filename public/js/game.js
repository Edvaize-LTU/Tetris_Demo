import { initNetwork, requestStartGame, requestCellClick, requestMovement } from "./network.js";
import { initUI } from "./ui.js";
import { createBoard, renderBoard } from "./render.js";
import { initInput } from "./input.js";

const ROWS = 20;
const COLS = 10;

createBoard(ROWS, COLS);

initNetwork(renderBoard);

initUI(() => {
    requestStartGame(1);
});

initInput(requestCellClick, requestMovement);