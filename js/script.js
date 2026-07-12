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

    let buttons = document.querySelectorAll("button");
    let div = document.querySelector("div");

    buttons.forEach((button, index, listObj) => {
        button.addEventListener("click", () => playRound(button.innerText));
    });

    function playRound(playerSelection) {

        let computerChoice = getComputerChoice();
        let humanChoice = playerSelection.toLowerCase();

        if ((humanChoice === "rock" && computerChoice === "rock") || 
            (humanChoice === "paper" && computerChoice === "paper") ||
            (humanChoice === "scissors" && computerChoice === "scissors")) {
                div.innerHTML += "Human: " + humanChoice + ", Computer: " + computerChoice
                                 + " - You both played '" + computerChoice
                                 + "'. Nobody wins! Score: " + humanScore + " - " + computerScore + "<br>";
        } else if ((humanChoice === "rock" && computerChoice === "scissors") || 
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")) {
                humanScore++;
                div.innerHTML += "Human: " + humanChoice + ", Computer: " + computerChoice
                                 + " - You win! " + humanChoice + " beats " + computerChoice
                                 + " Score: " + humanScore + " - " + computerScore + "<br>";
        } else {
            computerScore++;
            div.innerHTML += "Human: " + humanChoice + ", Computer: " + computerChoice
                                 + " - You lose! " + computerChoice + " beats " + humanChoice
                                 + " Score: " + humanScore + " - " + computerScore + "<br>";
        }


        if(humanScore == 5 || computerScore == 5) {
            if (humanScore > computerScore) {
                div.innerHTML += "You win the game!<br>";
            } else {
                div.innerHTML += "Computer wins the game!<br>";
            }
            buttons.forEach((button, index, listObj) => {
                button.disabled = true;
            });
        }
    }
}

playGame();