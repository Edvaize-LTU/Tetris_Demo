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
        }
    });
}