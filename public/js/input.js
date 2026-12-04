export function initInput(onMovement, onRotation) {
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
            case "ArrowUp":
                event.preventDefault();
                if (!event.repeat) // Prevent continuous rotation when holding the key
                    onRotation();
                break;
        }
    });
}