import { createCardElement } from './card.js';
import { stopTimer } from './game.js';

const themes = {

fruits:[
"images/apple.png",
"images/banana.png",
"images/grape.png",
"images/orange.png",
"images/strawberry.png",
"images/watermelon.png",
"images/pear.png",
"images/kiwi.png"
],

dogs:[
"images/basset.png",
"images/bordercollie.png",
"images/chihuahua.png",
"images/germanshepherd.png",
"images/goldenretriever.png",
"images/greatdane.png",
"images/husky.png",
"images/pitbull.png"
]

};

let firstCard = null;
let secondCard = null;
let lock = false;
let moves = 0;
let matched = 0;
let score = 0;

const flipSound = new Audio("sounds/flip.wav");
const matchSound = new Audio("sounds/match.wav");

function shuffle(array){
for(let i = array.length - 1; i > 0; i--){
const j = Math.floor(Math.random() * (i + 1));
[array[i], array[j]] = [array[j], array[i]];
}
}

export function createBoard(count, theme){

const board = document.getElementById("game-board");

if(!themes[theme]){
console.error("Theme not found:", theme);
return;
}

firstCard = null;
secondCard = null;
lock = false;
moves = 0;
matched = 0;
score = 0;

document.getElementById("moves").textContent = 0;
document.getElementById("score").textContent = 0;

board.innerHTML = "";

const columns = 4;
board.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;

board.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;

const cards = themes[theme].slice(0, count / 2);
const gameCards = [...cards, ...cards];

shuffle(gameCards);

gameCards.forEach(card => {

const el = createCardElement(card);
el.dataset.card = card;

el.addEventListener("click", () => flip(el));

board.appendChild(el);

});

}

function flip(card){

if(lock) return;
if(card === firstCard) return;

flipSound.currentTime = 0;
flipSound.play();

card.classList.add("flipped");
card.innerHTML = `<img src="${card.dataset.card}" alt="card">`;

if(!firstCard){
firstCard = card;
return;
}

secondCard = card;
moves++;

document.getElementById("moves").textContent = moves;

check();

}

function check(){

if(firstCard.dataset.card === secondCard.dataset.card){

matchSound.currentTime = 0;
matchSound.play();

score += 100;
matched++;

document.getElementById("score").textContent = score;

reset();

if(matched === document.querySelectorAll(".card").length / 2){

stopTimer();

setTimeout(() => {
alert("Voitit pelin!");
}, 400);

}

}else{

lock = true;

setTimeout(() => {

firstCard.classList.remove("flipped");
secondCard.classList.remove("flipped");

firstCard.innerHTML = "";
secondCard.innerHTML = "";

reset();

}, 1000);

}

}

function reset(){
[firstCard, secondCard, lock] = [null, null, false];
}