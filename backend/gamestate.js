const { PieceType, PieceBag, rotateShape } = require("./pieces.js");

const GameStatus = Object.freeze({
    IDLE: "idle",
    RUNNING: "running",
    GAME_OVER: "gameOver"
});

const LINE_SCORES = Object.freeze([0, 100, 300, 500, 800]);

class TetrisGame {
    #board;
    #activePiece = null;
    #pieceBag = new PieceBag();
    #status = GameStatus.IDLE;
    #score = 0;

    constructor(rows, cols) {
        this.#board = Array.from(
            {length: rows},
            () => Array(cols).fill(PieceType.EMPTY)
        );
    }

    get status() {
        return this.#status;
    }

    get gameOver() {
        return this.#status === GameStatus.GAME_OVER;
    }

    get isRunning() {
        return this.#status === GameStatus.RUNNING;
    }

    get score() {
        return this.#score;
    }

    get nextPiece() {
        return this.isRunning ? this.#pieceBag.peek() : null;
    }

    getBoardSnapshot() {
        const snapshot = this.#board.map(row => [...row]);
        if (!this.#activePiece) return snapshot;

        this.#writePieceToBoard(snapshot, this.#activePiece);
        return snapshot;
    }

    movePiece(direction) {
        if (!this.isRunning) return false;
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

    rotatePiece() {
        if (!this.isRunning) return false;
        if (!this.#activePiece) return false; // No active piece to rotate

        const rotatedPiece = { ...this.#activePiece };
        rotatedPiece.shape = rotateShape(rotatedPiece.shape);

        if (!this.#canPlacePiece(rotatedPiece)) {
            return false; // Rotation not possible due to collision or out of bounds
        }
        this.#activePiece = rotatedPiece;
        return true; // Rotation successful
    }

    tick() {
        if (!this.isRunning) return false;
        if (!this.movePiece("down")) {
            this.#placePiece();
            const linesCleared = this.#clearFullRows();
            this.#score += LINE_SCORES[linesCleared];
            this.#spawnPiece();
        }
        return true;
    }

    start() {
        if (this.isRunning) {
            return false;
        }

        this.#score = 0;
        this.#board.forEach(row => row.fill(PieceType.EMPTY));
        this.#pieceBag.reset();

        this.#status = GameStatus.RUNNING;
        this.#spawnPiece();

        return true;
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
                if (this.#board[boardRow][boardCol] !== PieceType.EMPTY) {
                    return false; // Collision with existing piece
                }
            }
        }

        return true; // The piece can be placed at the specified position
    }

    #spawnPiece() {
        const piece = this.#pieceBag.next();
        piece.row = 0;
        piece.col = Math.floor((this.#board[0].length - piece.shape[0].length) / 2);
        
        if (!this.#canPlacePiece(piece)) {
            this.#activePiece = null;
            this.#status = GameStatus.GAME_OVER;
            return;
        }
        this.#activePiece = piece; // Spawned a new piece successfully
    }

    #placePiece() {
        this.#writePieceToBoard(this.#board, this.#activePiece);
    }

    #writePieceToBoard(board, piece) {
        const { row, col, shape } = piece;

        for (let shapeRow = 0; shapeRow < shape.length; shapeRow++) {
            for (let shapeCol = 0; shapeCol < shape[shapeRow].length; shapeCol++) {
                if (shape[shapeRow][shapeCol] !== 0) {
                    board[row + shapeRow][col + shapeCol] = piece.type;
                }
            }
        }
    }

    #clearFullRows() {
        const ROWS = this.#board.length;
        const COLS = this.#board[0].length;

        const filteredBoard = this.#board.filter(
            row => row.some(cell => cell === PieceType.EMPTY)
        );

        const rowsCleared = ROWS - filteredBoard.length;

        const emptyRows = Array.from(
            { length: rowsCleared },
            () => Array(COLS).fill(PieceType.EMPTY)
        )
        this.#board = [...emptyRows, ...filteredBoard];

        return rowsCleared;
    }
}

module.exports = TetrisGame;