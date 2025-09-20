const choices = ["rock", "paper", "scissors"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");
let playerScore = 0;
let computerScore = 0;


const winSound = new Audio("win.mp3");
const loseSound = new Audio("lose.mp3");

if(result === "YOU WIN!"){ winSound.play(); }
if(result === "YOU LOSE!"){ loseSound.play(); }

function playGame(playerChoice){

    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    let result = "";

    if(playerChoice === computerChoice){
        result = "IT'S A TIE!";
    }
    else{
        switch(playerChoice){
            case "rock":
                result = (computerChoice === "scissors") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "paper":
                result = (computerChoice === "rock") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "scissors":
                result = (computerChoice === "paper") ? "YOU WIN!" : "YOU LOSE!";
                break;
        }
    }

    playerDisplay.textContent = `PLAYER: ${playerChoice}`;
    computerDisplay.textContent = `Computer: ${computerChoice}`;
    resultDisplay.textContent = result;

    resultDisplay.classList.remove("greenText", "redText");

    switch(result){
        case "YOU WIN!":
            resultDisplay.classList.add("greenText");
            playerScore++;
            playerScoreDisplay.textContent = playerScore;
            break;
        case "YOU LOSE!":
            resultDisplay.classList.add("redText");
            computerScore++;
            computerScoreDisplay.textContent = computerScore;
            break;
    }

          if (playerScore === 3 || computerScore === 3) {
        setTimeout(() => {
          if (playerScore === 3) {
            alert("🎉 Congratulations! You won!");
          } else {
            alert("💻 The computer won");
          }

          playerScore = 0;
          computerScore = 0;
          playerScoreDisplay.textContent = playerScore;
          computerScoreDisplay.textContent = computerScore;
          playerDisplay.textContent = "PLAYER:";
          computerDisplay.textContent = "COMPUTER:";
          resultDisplay.textContent = "";
        }, 100);
      }
      
}