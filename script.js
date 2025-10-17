let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  let compChoice = Math.floor(Math.random() * 3) + 1;
  if (compChoice === 1) {
    return "Rock";
  } else if (compChoice === 2) {
    return "Paper";
  } else {
    return "Scissors";
  }
}

function getHumanChoice() {
    let humanChoice = prompt("Rock, Paper or Scissors?");
    if (humanChoice = "Rock") {
    return "Rock";
    } else if (humanChoice = "Paper") {
        return "Paper";
    } else if (humanChoice = "Scissors") {
        return "Scissors"
    } else {
        return "";
    }
}

console.log(getComputerChoice());
console.log(getHumanChoice());
