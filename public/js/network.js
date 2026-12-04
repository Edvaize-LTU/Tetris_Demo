let socket;

function getSocket() {
    if (!socket) {
        throw new Error("Network not initialized");
    }
    return socket;
}

export function initNetwork(onBoardUpdate) {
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

    socket.on("gameOver", () => {
        console.log("Game over received from server");
        // TODO: Implement game over handling
        // onBoardUpdate(null); // Indicate game over to the UI
    });
}

export function requestStartGame(difficulty) {
    getSocket().emit("startGame", { difficulty });
}

export function requestCellClick(row, col) {
    getSocket().emit("cellClick", { row, col });
    console.log("Sent cell click request:", { row, col });
}

export function requestMovement(direction) {
    getSocket().emit("movePiece", { direction });
    console.log("Sent movement request:", { direction });
}