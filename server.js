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

    socket.emit("statusUpdate", game.status);
    console.log("Game Status:", game.status);

    socket.emit("scoreUpdate", game.score);
    socket.emit("nextPieceUpdate", game.nextPiece);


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

        if (!game.start()) return;
        io.emit("boardUpdate", game.getBoardSnapshot());
        io.emit("statusUpdate", game.status);
        console.log("Game Status:", game.status);

        const previousScore = game.score;
        io.emit("scoreUpdate", game.score);

        const previousNextType = game.nextPiece?.type;
        io.emit("nextPieceUpdate", game.nextPiece);

        gameTimer = setInterval(() => {
            if (game.tick()) {
                io.emit("boardUpdate", game.getBoardSnapshot());
            }
            if (previousScore !== game.score) {
                io.emit("scoreUpdate", game.score);
            }
            if (previousNextType !== game.nextPiece?.type) {
                io.emit("nextPieceUpdate", game.nextPiece);
            }


            if (game.gameOver) {
                clearInterval(gameTimer);
                gameTimer = null;

                io.emit("statusUpdate", game.status);
                console.log("Game Status:", game.status);

            }
        }, 500);
    });

    socket.on("movePiece", (data) => {
        if (!data) return;
        const { direction } = data;

        if (game.movePiece(direction)) {
            io.emit("boardUpdate", game.getBoardSnapshot());
        }
    });

    socket.on("rotatePiece", () => {
        if (game.rotatePiece())
            io.emit("boardUpdate", game.getBoardSnapshot());
    });
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});