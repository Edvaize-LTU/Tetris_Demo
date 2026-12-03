const button = document.getElementById("testButton");

button.addEventListener("click", () => {
    console.log("Button clicked!");
    button.textContent = "It works!";
})