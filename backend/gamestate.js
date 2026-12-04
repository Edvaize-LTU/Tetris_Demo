const { PieceType, getRandomPiece } = require("./pieces.js");

class TetrisGame {
    #board;
    #activePiece;
    #gameOver = false;

    constructor(rows, cols) {
        this.#board = Array.from(
            {length: rows},
            () => Array(cols).fill(PieceType.EMPTY)
        );
        this.#spawnPiece();
    }

    get gameOver() {
        return this.#gameOver;
    }

    getBoardSnapshot() {
        const snapshot = this.#board.map(row => [...row]);
        if (!this.#activePiece) return snapshot;

        this.#writePieceToBoard(snapshot, this.#activePiece);
        return snapshot;
    }

    movePiece(direction) {
        if (!this.#activePiece) return false;

        const movedPiece = { ...this.#activePiece }; // Shallow copy fine for movement since we only change row/col

        switch (direction) {
            case "left":
                movedPiece.col--;
                break;
            case "right":
                movedPiece.col++;
                break;
            case "down":
                movedPiece.row++;
                break;
            default:
                console.error("Invalid direction:", direction);
                return false;
        }

        if (!this.#canPlacePiece(movedPiece)) {
            return false;
        }

        this.#activePiece = movedPiece;
        return true;
    }

    //TODO: Redundant?
    toggleCell(row, col) {
        if (!this.#isInBoard(row, col))
            return false; // Invalid coordinates

        this.#board[row][col] = 1 - this.#board[row][col];

        return true; // Indicate that the cell was successfully toggled
    }

    tick() {
        if (this.#gameOver) return false;
        if (!this.movePiece("down")) {
            this.#placePiece();
            this.#spawnPiece();
        }
        return true;
    }

    reset() {
        this.#board.forEach(row => row.fill(PieceType.EMPTY));
        this.#gameOver = false;
        this.#spawnPiece();
    }

    #isInBoard(row, col) {
        return (
            Number.isInteger(row) &&
            Number.isInteger(col) &&
            row >= 0 && row < this.#board.length &&
            col >= 0 && col < this.#board[0].length
        );
    }

    #canPlacePiece(piece) {
        const { row, col, shape } = piece;

        for (let shapeRow = 0; shapeRow < shape.length; shapeRow++) {
            for (let shapeCol = 0; shapeCol < shape[shapeRow].length; shapeCol++) {
                if (shape[shapeRow][shapeCol] === PieceType.EMPTY) continue;

                const boardRow = row + shapeRow;
                const boardCol = col + shapeCol;

                if (!this.#isInBoard(boardRow, boardCol)) {
                    return false; // Out of bounds
                }
                if (this.#board[boardRow][boardCol] !== PieceType.EMPTY) {
                    return false; // Collision with existing piece
                }
            }
        }

        return true; // The piece can be placed at the specified position
    }

    #spawnPiece() {
        const piece = getRandomPiece();
        piece.row = 0;
        piece.col = Math.floor((this.#board[0].length - piece.shape[0].length) / 2);
        
        if (!this.#canPlacePiece(piece)) {
            this.#activePiece = null;
            this.#gameOver = true;
            return;
        }
        this.#activePiece = piece; // Spawned a new piece successfully
        return;
    }

    #placePiece() {
        this.#writePieceToBoard(this.#board, this.#activePiece);
    }

    #writePieceToBoard(board, piece) {
        const { row, col, shape } = piece;

        for (let shapeRow = 0; shapeRow < shape.length; shapeRow++) {
            for (let shapeCol = 0; shapeCol < shape[shapeRow].length; shapeCol++) {
                if (shape[shapeRow][shapeCol] !== PieceType.EMPTY) {
                    board[row + shapeRow][col + shapeCol] = piece.type;
                }
            }
        }
    }
}

module.exports = TetrisGame;