const mudarcor = document.querySelector(".mudar-cor");
const button = document.querySelector("button");

let mudou = false;

function mudarCores() {
    if (mudou === false) {
        document.body.style.backgroundColor = "blue";
        mudarcor.style.color = "red";
        mudou = true;
    } else {
        document.body.style.backgroundColor = "white";
        mudarcor.style.color = "black";
        mudou = false;
    }
}

button.onclick = mudarCores;
