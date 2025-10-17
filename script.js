let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3);
  if (computerChoice === 0) {
    return "Rock";
  } else if (computerChoice === 1) {
    return "Paper";
  } else {
    return "Scissors";
  }
}

function getHumanChoice() {
    let humanChoice = prompt("Rock, Paper or Scissors?").trim().toLowerCase();
    if (humanChoice === "rock") {
    return "Rock";
    } else if (humanChoice === "paper") {
        return "Paper";
    } else if (humanChoice === "scissors") {
        return "Scissors"
    } else {
        return null;
    }
}

function playRound(humanChoice, computerChoice) {
  const human = humanChoice
  const computer = computerChoice
  
  if (human === computer) {
    console.log("You drew with the clanker ;(");
    return;
  } else if((human === "Rock" && computer === "Scissors") || 
     (human === "Paper" && computer === "Rock") ||
     (human === "Scissors" && computer === "Paper")) {
      humanScore++
      console.log(`You beat the clanker! ;) ${humanChoice} beats ${computerChoice}`);
      return;
     } else {
      computerScore++
      console.log(`You lost to the clanker! >:( ${computerChoice} beats ${humanChoice}`);
      return;
     }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);

console.log(computerSelection);
console.log(humanSelection);
