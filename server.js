const express = require('express');
const { createServer } = require("node:http");
const { Server } = require("socket.io");

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    socket.emit("welcome", {
        message: "Welcome to Tetris!",
        playerId: socket.id
    });

    socket.on("startGame", (data) => {
        console.log("Player", socket.id,
            "requested a game at difficulty", data.difficulty);
    });
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});