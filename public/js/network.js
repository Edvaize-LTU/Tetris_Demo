let socket;

export function initNetwork() {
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
}

export function requestStartGame(difficulty) {
    socket.emit("startGame", {
        difficulty: difficulty
    });
}