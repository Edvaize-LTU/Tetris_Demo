let socket;

export function initNetwork(onBoardUpdate) {
    socket = io();

    socket.on("connect", () => {
        console.log("Connected to server:", socket.id);
    });

    socket.on("disconnect", () => {
        console.log("Disconnected from server:", socket.id);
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
    socket.emit("startGame", {
        difficulty: difficulty
    });
}

export function requestCellClick(row, col) {
    socket.emit("cellClick", {
        row: row,
        col: col
    });
}