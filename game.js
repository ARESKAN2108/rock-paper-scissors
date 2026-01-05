console.log("hello");

let humanScore = 0;
let computerScore = 0;

function getComputerChoice () {
    let computerChoice = Math.floor(Math.random() * 3) + 1;
    if(computerChoice == 1) {
        return "rock";
    } else if (computerChoice == 2) {
        return "paper";
    }
    return "scissors";
}

function getHumanChoice () {
    let humanChoise = prompt("What will you choose: Rock, Paper or Scissors?");
    return humanChoise.toLowerCase();
    
}


function playRound (computerChoice, humanChoise) {
    if (humanChoise == computerChoice) {
        console.log("Draw!");
    } else if ( humanChoise == "rock" && computerChoice == "scissors" || humanChoise == "paper" && computerChoice == "rock" ||humanChoise == "scissors" && computerChoice == "paper") {
        humanScore++;
        console.log("Computer lose! " + humanChoise + " beats " + computerChoice);
    } else {
        computerScore++;
        console.log("Human lose! " + computerChoice + " beats " + humanChoise);
    }
} 


function playGame () {
    for(let i = 1; i <= 5; i++) {
        let computerSelection = getComputerChoice();
        let humanSelection = getHumanChoice();
        playRound(computerSelection, humanSelection);
    }
    if(humanScore > computerScore) {
        console.log("Human win");
    } else if (humanScore < computerScore) {
        console.log("Computer win");
    } else return "Draw!";
}

playGame();