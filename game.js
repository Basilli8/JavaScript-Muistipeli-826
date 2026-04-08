import { createBoard } from './board.js';

let timer = 0;
let interval;

function startTimer(){
clearInterval(interval);

interval = setInterval(()=>{
timer++;
document.getElementById("timer").textContent = timer;
},1000);
}

export function stopTimer(){
clearInterval(interval);
}

document.addEventListener("DOMContentLoaded", () => {

const startBtn = document.getElementById("startGame");
const restartBtn = document.getElementById("restartGame");

startBtn.addEventListener("click", () => {

const count = parseInt(
document.getElementById("cardCount").value
);

const theme =
document.getElementById("themeSelect").value;

timer = 0;
document.getElementById("timer").textContent = 0;

createBoard(count, theme);
startTimer();

});

restartBtn.addEventListener("click", () => {

const count = parseInt(
document.getElementById("cardCount").value
);

const theme =
document.getElementById("themeSelect").value;

timer = 0;
document.getElementById("timer").textContent = 0;

createBoard(count, theme);

});

});