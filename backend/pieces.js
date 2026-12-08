const PieceType = Object.freeze({
    EMPTY: 0,
    I: 1,
    O: 2,
    T: 3,
    S: 4,
    Z: 5,
    J: 6,
    L: 7
});

const PIECES = [
    {
        type: PieceType.I,
        shape: [
            [0, 0, 0, 0],
            [1, 1, 1, 1],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ]
    },
    {
        type: PieceType.O,
        shape: [
            [1, 1],
            [1, 1]
        ]
    },
    {
        type: PieceType.T,
        shape: [
            [0, 1, 0],
            [1, 1, 1],
            [0, 0, 0]
        ]
    },
    {
        type: PieceType.S,
        shape: [
            [0, 1, 1],
            [1, 1, 0],
            [0, 0, 0]
        ]
    },
    {
        type: PieceType.Z,
        shape: [
            [1, 1, 0],
            [0, 1, 1],
            [0, 0, 0]
        ]
    },
    {
        type: PieceType.J,
        shape: [
            [1, 0, 0],
            [1, 1, 1],
            [0, 0, 0]
        ]
    },
    {
        type: PieceType.L,
        shape: [
            [0, 0, 1],
            [1, 1, 1],
            [0, 0, 0]
        ]
    }
];

class PieceBag {
    #bag = [];

    next() {
        if (this.#bag.length === 0) {
            this.#refillBag();
        }
        return structuredClone(this.#bag.shift()); // Return a deep copy to avoid mutation
    }

    peek() {
        if (this.#bag.length === 0) {
            this.#refillBag();
        }

        return structuredClone(this.#bag[0]); // Return a deep copy without removing it from the bag
    }

    reset() {
        this.#bag =[];
    }

    #refillBag() {
        this.#bag = [...PIECES];

        for (let i = this.#bag.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [this.#bag[i], this.#bag[j]] = [this.#bag[j], this.#bag[i]];
        }
    }
}

function rotateShape(shape) {
    const rows = shape.length;
    const cols = shape[0].length;
    const rotated = Array.from({ length: cols }, () => Array(rows).fill(0));

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            rotated[col][rows - 1 - row] = shape[row][col];
        }
    }

    return rotated;
}

module.exports = {
    PieceType,
    PieceBag,
    rotateShape
}