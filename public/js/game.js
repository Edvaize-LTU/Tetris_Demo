import { initNetwork, requestStartGame, requestMovement, requestRotation } from "./network.js";
import { initUI, updateButtonStatus, updateScore } from "./ui.js";
import { createBoard, renderBoard, renderNextPiece } from "./render.js";
import { initInput } from "./input.js";

const ROWS = 20;
const COLS = 10;

createBoard(ROWS, COLS);

initNetwork(renderBoard, updateButtonStatus, updateScore, renderNextPiece);

initUI(() => {
    requestStartGame(1);
});

initInput(requestMovement, requestRotation);