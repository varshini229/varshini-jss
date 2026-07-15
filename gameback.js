let arrow = document.getElementById("arrow");
let cartoon = document.getElementById("osho");
let box = document.querySelector(".box");

let playerY = 180;
let arrowX = box.clientWidth;

document.addEventListener("keydown", (e) => {

    let maxY = box.clientHeight - cartoon.clientHeight;

    if (e.key === "ArrowUp") {
        playerY -= 25;
        if (playerY < 0) playerY = 0;
    }

    if (e.key === "ArrowDown") {
        playerY += 25;
        if (playerY > maxY) playerY = maxY;
    }

    cartoon.style.top = playerY + "px";
});

setInterval(() => {

    arrowX -= 10;   // increase this value for more speed

    if (arrowX < -arrow.clientWidth) {
        arrowX = box.clientWidth;
    }

    arrow.style.left = arrowX + "px";

}, 20);