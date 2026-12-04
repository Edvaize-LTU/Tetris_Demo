class TetrisGame {
    #board;
    #activePiece;
    #gameOver = false;

    constructor(rows, cols) {
        this.#board = Array.from(
            {length: rows},
            () => Array(cols).fill(0)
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

        const newPosition = { ...this.#activePiece };
        switch (direction) {
            case "left":
                newPosition.col--;
                break;
            case "right":
                newPosition.col++;
                break;
            case "down":
                newPosition.row++;
                break;
            default:
                console.error("Invalid direction:", direction);
                return false;
        }

        if (!this.#canPlacePiece(newPosition)) {
            return false;
        }

        this.#activePiece = newPosition;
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
        return true; // Game continues
    }

    reset() {
        this.#board.forEach(row => row.fill(0));
        this.#activePiece = null;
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
                if (shape[shapeRow][shapeCol] === 0) continue;

                const boardRow = row + shapeRow;
                const boardCol = col + shapeCol;

                if (!this.#isInBoard(boardRow, boardCol)) {
                    return false; // Out of bounds
                }
                if (this.#board[boardRow][boardCol] === 1) {
                    return false; // Collision with existing piece
                }
            }
        }

        return true; // The piece can be placed at the specified position
    }

    #spawnPiece() {
        const row = 0;
        const col = Math.floor(this.#board[0].length / 2) - 1;
        const piece = {
            row: row,
            col: col,
            shape: [
                [0, 1, 0],
                [1, 1, 1]
            ]
        };
        
        if (!this.#canPlacePiece(piece)) {
            this.#activePiece = null;
            this.#gameOver = true;
            return false; // Game over
        }
        this.#activePiece = piece;
        return true; // Piece spawned successfully
    }

    #placePiece() {
        this.#writePieceToBoard(this.#board, this.#activePiece);
    }

    #writePieceToBoard(board, piece) {
        const { row, col, shape } = piece;

        for (let shapeRow = 0; shapeRow < shape.length; shapeRow++) {
            for (let shapeCol = 0; shapeCol < shape[shapeRow].length; shapeCol++) {
                if (shape[shapeRow][shapeCol] === 1) {
                    board[row + shapeRow][col + shapeCol] = 1;
                }
            }
        }
    }
}

module.exports = TetrisGame;