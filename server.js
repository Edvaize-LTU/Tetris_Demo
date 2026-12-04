const express = require('express');
const { createServer } = require("node:http");
const { Server } = require("socket.io");

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static("public"));

const ROWS = 20;
const COLS = 10;

//Logical board representation initialization
const board = Array.from(
    { length: ROWS },
    () => Array(COLS).fill(0)
);

board[7][4] = 1;
board[6][3] = 1;
board[6][4] = 1;
board[6][5] = 1;

io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    socket.emit("welcome", {
        message: "Welcome to Tetris!",
        playerId: socket.id
    });

    socket.emit("boardUpdate", board);

    socket.on("startGame", (data) => {
        if (!data) return;

        const { difficulty } = data;
        if (!Number.isInteger(difficulty)
            || difficulty < 1 || difficulty > 3) {
            console.error("Invalid difficulty level");
            return;
        }

        console.log("Player", socket.id,
            "requested a game at difficulty", data.difficulty);
    });

    socket.on("cellClick", (data) => {
        // Validate the received data
        if (!data) return;
        const { row, col } = data;
        if (
            !Number.isInteger(row) ||
            !Number.isInteger(col) ||
            row < 0 || row >= ROWS ||
            col < 0 || col >= COLS
        ) {
            console.error("Invalid cell coordinates");
            return;
        }

        console.log("Player", socket.id,
            "clicked cell at row", row, "col", col);

        board[row][col] = 1 - board[row][col];

        io.emit("boardUpdate", board);
    });
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});