class TetrisGame {
    #board;
    #activePiece;

    constructor(rows, cols) {
        this.#board = Array.from(
            {length: rows},
            () => Array(cols).fill(0)
        );
        this.#activePiece = {
            row: 5,
            col: 3,
            shape: [
                [0, 1, 0],
                [1, 1, 1]
            ]
        }
    }

    getBoardSnapshot() {
        const snapshot = this.#board.map(row => [...row]);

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

        if (!this.#canPlacePiece(row, col)) {
            console.error("Cannot move piece to", { row, col });
            return false;
        }

        this.#activePiece.row = row;
        this.#activePiece.col = col;
        return true;
    }

    //TODO: Remove?
    toggleCell(row, col) {
        if (
            !Number.isInteger(row) ||
            !Number.isInteger(col) ||
            row < 0 || row >= this.#board.length ||
            col < 0 || col >= this.#board[0].length
        ) {
            return false; // Invalid coordinates
        }

        this.#board[row][col] = 1 - this.#board[row][col];

        return true; // Indicate that the cell was successfully toggled
    }

    #isInBoard(row, col) {
        if (
            !Number.isInteger(row) ||
            !Number.isInteger(col) ||
            row < 0 || row >= this.#board.length ||
            col < 0 || col >= this.#board[0].length
        ) {
            return false; // Invalid coordinates
        }
        return true; // Valid coordinates
    }



    #canPlacePiece(row, col) {
        const { shape } = this.#activePiece;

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

        return true; // Placeholder for actual collision detection logic
    }
}

module.exports = TetrisGame;