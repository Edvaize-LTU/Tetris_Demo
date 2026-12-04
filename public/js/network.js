let socket;

function getsocket() {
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
        console.log("Disconnected from server:", socket.id, reason);
    });

    socket.on("welcome", (data) => {
        console.log(data.message);
        console.log(data.playerId);
    });

    socket.on("boardUpdate", (board) => {
        console.log("Received board update:", board);
        onBoardUpdate(board);
    });
}

export function requestStartGame(difficulty) {
    getsocket().emit("startGame", { difficulty });
}

export function requestCellClick(row, col) {
    getsocket().emit("cellClick", { row, col });
    console.log("Sent cell click request:", { row, col });
}