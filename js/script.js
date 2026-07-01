function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3) + 1;
    switch (choice) {
        case 1:
            return "rock";
            break;
        case 2:
            return "paper";
            break;
        case 3:
            return "scissors";
            break;
    }
}

function getHumanChoice() {
    return prompt("What's your choice?");
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound() {
        let computerChoice = getComputerChoice();
        let humanChoice = getHumanChoice().toLowerCase();

        if ((humanChoice === "rock" && computerChoice === "rock") || 
            (humanChoice === "paper" && computerChoice === "paper") ||
            (humanChoice === "scissors" && computerChoice === "scissors")) {
                console.log("You both played '" + computerChoice + "'. Nobody wins!")
        } else if ((humanChoice === "rock" && computerChoice === "scissors") || 
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")) {
                console.log("You win! " + humanChoice + " beats " + computerChoice + ".");
                humanScore++;
        } else {
            console.log("You lose! " + computerChoice + " beats " + humanChoice + ".");
            computerScore++;
        }
    }

    for(let i = 1;i <= 5; i++) {
        playRound();
    }

    if (humanScore > computerScore) {
        console.log("You win the game!");
    } else {
        console.log("Xomputer wins the game!");
    }
}

playGame();