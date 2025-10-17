function getComputerChoice() {
  let computersChoice = Math.floor(Math.random() * 3) + 1;
  if (computersChoice === 1) {
    return "Rock";
  } else if (computersChoice === 2) {
    return "Paper";
  } else {
    return "Scissors";
  }
}

console.log(getComputerChoice());
