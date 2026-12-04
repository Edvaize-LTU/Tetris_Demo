import { initNetwork, requestStartGame, requestMovement, requestRotation } from "./network.js";
import { initUI, updateButtonStatus } from "./ui.js";
import { createBoard, renderBoard } from "./render.js";
import { initInput } from "./input.js";

const ROWS = 20;
const COLS = 10;
let game_status = null;

createBoard(ROWS, COLS);

initNetwork(renderBoard, updateButtonStatus());

initUI(() => {
    requestStartGame(1);
});

initInput(requestMovement, requestRotation);