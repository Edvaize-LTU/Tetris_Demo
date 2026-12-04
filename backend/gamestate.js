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

        const { row, col, shape } = this.#activePiece;
        for (let shapeRow = 0; shapeRow < shape.length; shapeRow++) {
            for (let shapeCol = 0; shapeCol < shape[shapeRow].length; shapeCol++) {
                if (shape[shapeRow][shapeCol] === 1)
                    snapshot[row + shapeRow][col + shapeCol] = 1;
            }
        }

        return snapshot;
    }

    movePiece(direction) {
        if (!this.#activePiece) return false;

        let { row, col } = this.#activePiece;

        switch (direction) {
            case "left":
                col--;
                break;
            case "right":
                col++;
                break;
            case "down":
                row++;
                break;
            default:
                console.error("Invalid direction:", direction);
                return false;
        }

        if (!this.#canPlacePiece(row, col, this.#activePiece)) {
            return false;
        }

        this.#activePiece.row = row;
        this.#activePiece.col = col;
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
            if (!this.#spawnPiece()) {
                this.#gameOver = true;
                return true; // Game over
            }
        }
        return true; // Game continues
    }

    reset() {
        this.#board = Array.from(
            {length: this.#board.length},
            () => Array(this.#board[0].length).fill(0)
        );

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

    #canPlacePiece(row, col, piece) {
        const { shape } = piece;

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
        
        if (!this.#canPlacePiece(row, col, piece)) {
            this.#activePiece = null;
            return false; // Game over
        }
        this.#activePiece = piece;
        return true; // Piece spawned successfully
    }

    #placePiece() {
        const { row, col, shape } = this.#activePiece;

        for (let shapeRow = 0; shapeRow < shape.length; shapeRow++) {
            for (let shapeCol = 0; shapeCol < shape[shapeRow].length; shapeCol++) {
                if (shape[shapeRow][shapeCol] === 1) {
                    this.#board[row + shapeRow][col + shapeCol] = 1;
                }
            }
        }
    }
}

module.exports = TetrisGame;