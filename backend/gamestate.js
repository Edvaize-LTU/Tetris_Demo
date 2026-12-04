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
                snapshot[row + shapeRow][col + shapeCol] = (shape[shapeRow][shapeCol] === 1) ? 1 : snapshot[row + shapeRow][col + shapeCol];
            }
        }

        return snapshot;
    }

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
}

module.exports = TetrisGame;