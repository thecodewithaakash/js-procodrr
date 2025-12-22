console.log("Rock paper Scissor!");

// Score board
const myScore = document.querySelector(".myScore");
const computerScore = document.querySelector(".computerScore");

// gamePlay
// const userhand = document.querySelector(".userhand");
// const computerhand = document.querySelector(".computerhand");

const getRandomNumber = (min, max) => {
  // - ceil(min) → ensures the smallest integer ≥ min is included.
  // - floor(max) → ensures the largest integer ≤ max is included.

  min = Math.ceil(min); // Math.ceil(1.5) -> 2
  max = Math.floor(max); // Math.floor(1.5) -> 1
  return Math.floor(Math.random() * (max - min)) + min;
};

const moves = {
  0: "rock",
  1: "paper",
  2: "scissor",
};

function computerChoose() {
  const res = getRandomNumber(0, 3);
  const values = Object.values(moves);

  if (values[res] === "rock") {
    console.log(`computer: ${values[res]}`)
    return values[res];
  }else if (values[res] === "paper"){
    console.log(`computer: ${values[res]}`);
    return values[res];
  } else{
    console.log(`computer: ${values[res]}`);
    return values[res];
  }
}

// user selection
const rock = document.querySelector(".rock");
const paper = document.querySelector(".paper");
const scissor = document.querySelector(".scissor");
let user;

rock.addEventListener("click", () => {
  let computer = computerChoose();
  console.log("User: rock");
  user = "rock";

 winSelection(computer,user)
});

paper.addEventListener("click", () => {
  let computer = computerChoose();
  console.log("User: paper");
  user = "paper";

 winSelection(computer,user)
});

scissor.addEventListener("click", () => {
 let computer = computerChoose();
  console.log("User: Scissor");
  user = "scissor";

 winSelection(computer,user)
});

function winSelection(computerChoice,userChoice){
  if(computerChoice === userChoice){
    console.log("both Gets 1 Points🤜🤛");
  }else if(computerChoice === "rock" && userChoice === "paper"){
    console.log(`computer choose: ${computerChoice} & user choose: ${userChoice}.so user win,user Gets 1 points`);
  } else if(computerChoice === 'paper' && userChoice === 'rock'){
    console.log(`computer choose: ${computerChoice} & user choose: ${userChoice}.so computer win,Computer Gets 1 points`);
  }else if(computerChoice === 'scissor' && userChoice === 'rock'){
    console.log(`computer choose: ${computerChoice} & user choose: ${userChoice}.so user win,user Gets 1 points`);
  }else if(computerChoice === 'rock' && userChoice === 'scissor'){
    console.log(`computer choose: ${computerChoice} & user choose: ${userChoice}.so computer win,computer Gets 1 points`);
  }else if(computerChoice === 'scissor' && userChoice === 'paper'){
    console.log(`computer choose: ${computerChoice} & user choose: ${userChoice}.so computer win,computer Gets 1 points`);
  }else if(computerChoice === "paper" && userChoice === "scissor"){
    console.log(`computer choose: ${computerChoice} & user choose: ${userChoice}.so user win,user Gets 1 points`);
  }
}