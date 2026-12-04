export function initInput(onCellClick, onMovement) {
    document.addEventListener("keydown", (event) => {
        switch (event.key) {
            case "ArrowLeft":
                event.preventDefault();
                onMovement("left");
                break;
            case "ArrowRight":
                event.preventDefault();
                onMovement("right");
                break;
            case "ArrowDown":
                event.preventDefault();
                onMovement("down");
                break;
            default:
                break;
        }
    });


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