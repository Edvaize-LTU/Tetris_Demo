const express = require('express');
const { createServer } = require("node:http");
const { Server } = require("socket.io");
const TetrisGame = require("./backend/gamestate.js");

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static("public"));

const ROWS = 20;
const COLS = 10;
const game = new TetrisGame(ROWS, COLS);

let gameTimer = null;

io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    socket.emit("welcome", {
        message: "Welcome to Tetris!",
        playerId: socket.id
    });

    socket.emit("boardUpdate", game.getBoardSnapshot());

    socket.on("startGame", (data) => {
        if (gameTimer !== null) return;
        if (!data) return;

        const { difficulty } = data;

        if (!Number.isInteger(difficulty)
            || difficulty < 1 || difficulty > 3) {
            console.error("Invalid difficulty level");
            return;
        }

        console.log("Player", socket.id,
            "requested a game at difficulty", difficulty);

        game.reset();
        io.emit("boardUpdate", game.getBoardSnapshot());

        gameTimer = setInterval(() => {
            if (game.tick()) {
                io.emit("boardUpdate", game.getBoardSnapshot());
            }

            if (game.gameOver) {
                clearInterval(gameTimer);
                gameTimer = null;
                console.log("Game over for player", socket.id);

                io.emit("gameOver");
            }
        }, 500);
    });

    socket.on("cellClick", (data) => {
        // Validate the received data
        if (!data) return;
        const { row, col } = data;

        if (!game.toggleCell(row, col)) {
            console.error("Invalid cell coordinates");
            return;
        }

        console.log("Player", socket.id,
            "clicked cell at row", row, "col", col);

        io.emit("boardUpdate", game.getBoardSnapshot());
    });

    socket.on("movePiece", (data) => {
        if (!data) return;
        const { direction } = data;

        if (game.movePiece(direction)) {
            console.log("Player", socket.id,
                "moved piece", direction);
            io.emit("boardUpdate", game.getBoardSnapshot());
        }
    });
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});