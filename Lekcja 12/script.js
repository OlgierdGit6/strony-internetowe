"use strict";

const btn = document.getElementById("run-btn");
const container = document.getElementById("game-container");
const scoreDisplay = document.getElementById("score");

let score = 0;

function movebutton() {
    const maxX = container.clientWidth - btn.offsetWidth;
    const maxY = container.clientHeight - btn.offsetWidth;
   
    const losoweX = Math.floor(Math.random() * (maxX + 1));
    const losoweY = Math.floor(Math.random() * (maxY + 1));

    btn.style.left = `${losoweX}px`;
    btn.style.top = `${losoweY}px`;
}

btn.addEventListener("mouseover", movebutton);

btn.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = `Kliknięcia: ${score}`;
})