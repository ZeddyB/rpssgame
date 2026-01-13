let userScore = 0;
let computerScore = 0;
let round = 1;

// Show username after login
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        alert("Please fill in both fields");
    } else {
        document.getElementById("loginSection").style.display = "none";
        document.getElementById("gameSection").style.display = "block";
        document.getElementById("playerName").innerText = user;
    }
}

// Main game function
function playGame(userChoice) {
    let choices = ["Rock", "Paper", "Scissors"];
    let computerChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById("userChoice").innerHTML = "You chose: " + userChoice;
    document.getElementById("computerChoice").innerHTML = "Computer chose: " + computerChoice;

    let result = "";
    if (userChoice === computerChoice) result = "Draw";
    else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {
        result = "You Win!";
        userScore++;
    } else {
        result = "Computer Wins!";
        computerScore++;
    }

    document.getElementById("userScore").innerText = userScore;
    document.getElementById("computerScore").innerText = computerScore;
    document.getElementById("winner").innerText = result;

    // Add history row
    let table = document.getElementById("history");
    let newRow = table.insertRow();
    newRow.insertCell(0).innerText = round;
    newRow.insertCell(1).innerText = userChoice;
    newRow.insertCell(2).innerText = computerChoice;
    newRow.insertCell(3).innerText = result;
    round++;
}

// Reset function
function resetGame() {
    userScore = 0;
    computerScore = 0;
    round = 1;

    document.getElementById("userScore").innerText = 0;
    document.getElementById("computerScore").innerText = 0;
    document.getElementById("userChoice").innerText = "";
    document.getElementById("computerChoice").innerText = "";
    document.getElementById("winner").innerText = "";

    // Clear table except headers
    let table = document.getElementById("history");
    while (table.rows.length > 1) {
        table.deleteRow(1);
    }

    // Show login section again
    document.getElementById("gameSection").style.display = "none";
    document.getElementById("loginSection").style.display = "flex";
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}
