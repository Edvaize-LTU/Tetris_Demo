export function initUI(onStartGame) {
    const startButton = document.getElementById("startButton");

    startButton.addEventListener("click", () => {
        console.log("Startbutton clicked!");
        onStartGame();
    });
}

export function updateButtonStatus(status) {
    const startButton = document.getElementById("startButton");

    switch (status) {
        case "idle":
            startButton.disabled = false;
            startButton.textContent = "Start";
            break;
        case "running":
            startButton.disabled = true;
            startButton.textContent = "Playing...";
            break;
        case "gameOver":
            startButton.disabled = false;
            startButton.textContent = "Play again";
            break;
        default:
            console.error("Unknown game status", status);
            break;
    }
}

export function updateScore(score) {
    const scoreValue = document.getElementById("scoreValue");
    scoreValue.textContent = score;
}