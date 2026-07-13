// ─────────────────────────────────────────────
// Step 1: Confirm JS is linked correctly
// ─────────────────────────────────────────────
console.log("Hello World");


// ─────────────────────────────────────────────
// Step 2: Computer choice
// ─────────────────────────────────────────────

function getComputerChoice() {
  const random = Math.random();

  if (random < 0.33) {
    return "rock";
  } else if (random < 0.66) {
    return "paper";
  } else {
    return "scissors";
  }
}

// Test Step 2
console.log("Computer chose:", getComputerChoice());


// ─────────────────────────────────────────────
// Step 3: Human choice
// ─────────────────────────────────────────────

function getHumanChoice() {
  const input = prompt("Enter your choice: rock, paper, or scissors");
  return input.toLowerCase();
}


// ─────────────────────────────────────────────
// Step 4: Score variables (global scope)
// ─────────────────────────────────────────────

let humanScore = 0;
let computerScore = 0;


// ─────────────────────────────────────────────
// Step 5: Play a single round
// ─────────────────────────────────────────────

function playRound(humanChoice, computerChoice) {
  // Make humanChoice case-insensitive
  humanChoice = humanChoice.toLowerCase();

  // Tie
  if (humanChoice === computerChoice) {
    console.log(`It's a tie! You both chose ${humanChoice}.`);
    return;
  }

  // Human wins conditions
  if (
    (humanChoice === "rock"     && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "paper")    ||
    (humanChoice === "paper"    && computerChoice === "rock")
  ) {
    humanScore++;
    console.log(
      `You win! ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}.`
    );
    return;
  }

  // Computer wins
  computerScore++;
  console.log(
    `You lose! ${capitalize(computerChoice)} beats ${capitalize(humanChoice)}.`
  );
}

// Helper: capitalise first letter
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}


// ─────────────────────────────────────────────
// Step 6: Play a full 5-round game
// (included so you can test everything together)
// ─────────────────────────────────────────────

function playGame() {
  humanScore = 0;
  computerScore = 0;

  for (let round = 1; round <= 5; round++) {
    console.log(`--- Round ${round} ---`);
    const humanChoice    = getHumanChoice();
    const computerChoice = getComputerChoice();
    console.log(`You chose: ${humanChoice} | Computer chose: ${computerChoice}`);
    playRound(humanChoice, computerChoice);
    console.log(`Score → You: ${humanScore} | Computer: ${computerScore}`);
  }

  console.log("=== Game Over ===");
  if (humanScore > computerScore) {
    console.log(`🏆 You win the game! ${humanScore} – ${computerScore}`);
  } else if (computerScore > humanScore) {
    console.log(`💻 Computer wins the game! ${computerScore} – ${humanScore}`);
  } else {
    console.log(`🤝 It's a tie! ${humanScore} – ${computerScore}`);
  }
}

// Start the game
playGame();