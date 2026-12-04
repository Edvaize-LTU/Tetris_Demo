class TetrisGame {
    #board;

    constructor(rows, cols) {
        this.#board = Array.from(
            {length: rows},
            () => Array(cols).fill(0)
        );

        //Temporary test data to visualize the board
        this.#board[7][4] = 1;
        this.#board[6][3] = 1;
        this.#board[6][4] = 1;
        this.#board[6][5] = 1;
    }

    getBoard() {
        return this.#board.map(row => [...row]);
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