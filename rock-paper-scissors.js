function getComputerChoice(){
   const randomNum = Math.floor(Math.random() * 3);
switch(randomNum){
    case 1: return choice = "rock"
    case 2: return choice = "paper"
    case 0: return choice = "scissors"
}
}

function playGame(){
    let humanScore = 0
    let computerScore = 0
    
    const options = document.createElement("div");
    document.body.appendChild(options);

    const rockBtn = document.createElement("button");
    const paperBtn = document.createElement("button");
    const scissorsBtn = document.createElement("button");
    rockBtn.textContent = "Rock"
    paperBtn.textContent = "Paper"
    scissorsBtn.textContent = "Scissors"
    options.appendChild(rockBtn);
    options.appendChild(paperBtn);
    options.appendChild(scissorsBtn);

    
    const resultDiv = document.createElement("div");
    const scoreDiv = document.createElement("div");
    options.appendChild(resultDiv);
    options.appendChild(scoreDiv);

    function updateScore(){
        scoreDiv.textContent = `You: ${humanScore} Computer: ${computerScore}`
    }

    rockBtn.addEventListener("click", ()=>{
        playRound("rock");
    })
    paperBtn.addEventListener("click", ()=>{
        playRound("paper");
    })
    scissorsBtn.addEventListener("click", ()=>{
        playRound("scissors");
    })
    
    function playRound(humanSelection){
    let computerSelection = getComputerChoice()
    let message;
    if (humanSelection == computerSelection){
        message = "It's a tie!"
    } else if(
        (humanSelection == "scissors" && computerSelection == "paper") ||
        (humanSelection == "paper") && (computerSelection =="rock") || 
        (humanSelection == "rock") && (computerSelection == "scissors") 
    ){
        humanScore++;
        message="You won!"
    } else {
        computerScore++
        message = "Computer won!"
    }
    resultDiv.textContent = message;
    updateScore();
    if (humanScore === 5 || computerScore === 5) {
        resultDiv.textContent += humanScore === 5 ? " — YOU WIN THE GAME!" : " — COMPUTER WINS THE GAME!";
        rockBtn.disabled = true;
        paperBtn.disabled = true;
        scissorsBtn.disabled = true;}}
    updateScore();
}

playGame();

