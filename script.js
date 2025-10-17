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
    return "Scissors";
  } else {
    return alert("Automatic DEFEAT to a CLANKER!!!");
  }
}

function playGame() {
  function playRound(humanChoice, computerChoice) {
    const human = humanChoice;
    const computer = computerChoice;

    if (human === computer) {
      console.log("You drew with the clanker ;(");
      return;
    } else if (
      (human === "Rock" && computer === "Scissors") ||
      (human === "Paper" && computer === "Rock") ||
      (human === "Scissors" && computer === "Paper")
    ) {
      humanScore++;
      console.log(
        `You beat the clanker! ;) ${humanChoice} beats ${computerChoice}`
      );
      return;
    } else {
      computerScore++;
      console.log(
        `You lost to the clanker! >:( ${computerChoice} beats ${humanChoice}`
      );
      return;
    }
  }

  for (let i = 1; i <= 5; i++) {
    console.log(`\nRound ${i}`);
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    console.log(`Computer chose: ${computerSelection}`);
    playRound(humanSelection, computerSelection);
  }

  console.log("\nFinal Score");
    if (humanScore > computerScore) {
        console.log(`Yay for HUMANITY! ${humanScore} to ${computerScore}`);
    } else if (computerScore > humanScore) {
        console.log(`The CLANKERS have won... ${computerScore} to ${humanScore}`);
    } else {
        console.log(`We drew today, but tomorrow we play AGAIN! ${humanScore} to ${computerScore}`);
    }
}

playGame();