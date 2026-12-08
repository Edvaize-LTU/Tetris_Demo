let socket;

function getSocket() {
    if (!socket) {
        throw new Error("Network not initialized");
    }
    return socket;
}

export function initNetwork(onBoardUpdate, onStatusUpdate, onScoreUpdate, onNextPieceUpdate) {
    if (socket) {
        throw new Error("Network already initialized");
    }

    socket = io();

    socket.on("connect", () => {
        console.log("Connected to server:", socket.id);
    });

    socket.on("disconnect", (reason) => {
        console.log("Disconnected from server:", reason);
    });

    socket.on("welcome", (data) => {
        console.log(data.message);
        console.log(data.playerId);
    });

    socket.on("boardUpdate", (board) => {
        console.log("Received board update:", board);
        onBoardUpdate(board);
    });

    socket.on("statusUpdate", (status) => {
        onStatusUpdate(status);
    })

    socket.on("gameOver", () => {
        console.log("Game over received from server");
    });

    socket.on("scoreUpdate", (score) => {
        onScoreUpdate(score);
    })

    socket.on("nextPieceUpdate", (nextPiece) => {
        onNextPieceUpdate(nextPiece);
    });
}

export function requestStartGame(difficulty) {
    getSocket().emit("startGame", { difficulty });
}

export function requestMovement(direction) {
    getSocket().emit("movePiece", { direction });
    console.log("Sent movement request:", { direction });
}

export function requestRotation() {
    getSocket().emit("rotatePiece");
    console.log("Sent rotation request");
}