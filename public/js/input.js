export function initInput(onCellClick) {
    const boardElement = document.getElementById("board");

    boardElement.addEventListener("click", (event) => {
        const cell = event.target;

        if (!cell.classList.contains("cell")) {
            return;
        }

        const row = Number(cell.dataset.row);
        const col = Number(cell.dataset.col);

        onCellClick(row, col);
    });
}