const choices = {
    Rock: "✊",
    Paper: "✋",
    Scissors: "✌️"
};

let scores = {
    player: 0,
    computer: 0,
    draw: 0
};

function Play(choice) {
    const options = ["Rock", "Paper", "Scissors"];
    const computerChoice = options[Math.floor(Math.random() * options.length)];
    let result;

    if (choice === computerChoice) {
        result = "It's a draw!";
        scores.draw++;
    } else if (
        (choice === "Rock" && computerChoice === "Scissors") ||
        (choice === "Paper" && computerChoice === "Rock") ||
        (choice === "Scissors" && computerChoice === "Paper")
    ) {
        result = "You win!";
        scores.player++;
    } else {
        result = "Robot wins!";
        scores.computer++;
    }

    const playerChoiceElement = document.getElementById("playerChoice");
    const computerChoiceElement = document.getElementById("computerChoice");
    const resultElement = document.getElementById("res");

    playerChoiceElement.textContent = choices[choice];
    computerChoiceElement.textContent = choices[computerChoice];
    resultElement.textContent = result;
    resultElement.className = "result " + (result === "You win!" ? "result--win" : result === "Robot wins!" ? "result--lose" : "result--draw");

    playerChoiceElement.classList.remove("choice--pop");
    computerChoiceElement.classList.remove("choice--pop");
    void playerChoiceElement.offsetWidth;
    playerChoiceElement.classList.add("choice--pop");
    computerChoiceElement.classList.add("choice--pop");

    document.getElementById("playerScore").textContent = scores.player;
    document.getElementById("computerScore").textContent = scores.computer;
    document.getElementById("drawScore").textContent = scores.draw;
}

function ResetGame() {
    scores = { player: 0, computer: 0, draw: 0 };
    document.getElementById("playerScore").textContent = "0";
    document.getElementById("computerScore").textContent = "0";
    document.getElementById("drawScore").textContent = "0";
    document.getElementById("playerChoice").textContent = "❔";
    document.getElementById("computerChoice").textContent = "❔";
    document.getElementById("res").textContent = "Pick your move!";
    document.getElementById("res").className = "result";
}