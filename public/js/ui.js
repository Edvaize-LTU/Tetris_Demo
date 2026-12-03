export function initUI(onStartGame) {
    const startButton = document.getElementById("startButton");

    startButton.addEventListener("click", () => {
        console.log("Startbutton clicked!");
        onStartGame();
    });
}

