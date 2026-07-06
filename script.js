const gameBoard = document.getElementById("game-board");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restart-btn");
const startButton = document.getElementById("start-btn");
const gameOverPopup = document.getElementById("game-over-popup");
const finalScore = document.getElementById("final-score");
const playAgainButton = document.getElementById("play-again-btn");
const exitButton = document.getElementById("exit-btn");


function startGame(){

    startButton.style.display = "none";

    restartButton.style.display = "none";

    gameOverPopup.style.display = "none";

    generateFood();

    gameLoop = setInterval(moveSnake,200);

}

let score = 0;

const snake = [{ x: 10, y: 10 }];

let food = {
    x: 5,
    y: 5
};

let dx = 1;
let dy = 0;

//---------------- DRAW FOOD ----------------//

function drawFood() {
    const foodElement = document.createElement("div");

    foodElement.classList.add("food");
    foodElement.style.gridColumnStart = food.x;
    foodElement.style.gridRowStart = food.y;

    gameBoard.appendChild(foodElement);
}

//---------------- DRAW SNAKE ----------------//

function drawSnake() {
    gameBoard.innerHTML = "";

    snake.forEach(part => {
        const snakeElement = document.createElement("div");

        snakeElement.classList.add("snake");
        snakeElement.style.gridColumnStart = part.x;
        snakeElement.style.gridRowStart = part.y;

        gameBoard.appendChild(snakeElement);
    });

    drawFood();
}

//---------------- FOOD ----------------//

function generateFood() {

    do {
        food.x = Math.floor(Math.random() * 20) + 1;
        food.y = Math.floor(Math.random() * 20) + 1;

    } while (
        snake.some(part => part.x === food.x && part.y === food.y)
    );
}

//---------------- GAME OVER ----------------//

function gameOver(){
    clearInterval(gameLoop);
    finalScore.textContent = score;
    gameOverPopup.style.display = "block";
}

//---------------- RESTART ----------------//

function restartGame() {

    dx = 1;
    dy = 0;

    snake.length = 0;

    snake.push({
        x: 10,
        y: 10
    });

    dx = 1;
    dy = 0;

    score = 0;
    scoreElement.textContent = score;

    generateFood();

    drawSnake();

    clearInterval(gameLoop);

    restartButton.style.display = "none";

    gameLoop = setInterval(moveSnake,200);
}

//---------------- MOVE ----------------//

function moveSnake() {

    const head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy
    };

    // Wall Collision
    if (
        head.x < 1 ||
        head.x > 20 ||
        head.y < 1 ||
        head.y > 20
    ) {
        gameOver();
        return;
    }

    // Self Collision
    if (
        snake.some(part => part.x === head.x && part.y === head.y)
    ) {
        gameOver();
        return;
    }

    snake.unshift(head);

    // Eat Food
    if (head.x === food.x && head.y === food.y) {

        score++;
        scoreElement.textContent = score;

        generateFood();

    } else {

        snake.pop();
    }

    drawSnake();
}

//---------------- GAME LOOP ----------------//

let gameLoop;

//---------------- CONTROLS ----------------//

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {

    if (event.key === "ArrowUp" && dy !== 1) {
        dx = 0;
        dy = -1;
    }

    else if (event.key === "ArrowDown" && dy !== -1) {
        dx = 0;
        dy = 1;
    }

    else if (event.key === "ArrowLeft" && dx !== 1) {
        dx = -1;
        dy = 0;
    }

    else if (event.key === "ArrowRight" && dx !== -1) {
        dx = 1;
        dy = 0;
    }
}

//---------------- RESTART BUTTON ----------------//

restartButton.addEventListener("click", restartGame);
startButton.addEventListener("click",startGame);

playAgainButton.addEventListener("click", () => {
    gameOverPopup.style.display = "none";
    restartGame();
});

exitButton.addEventListener("click", () => {

    clearInterval(gameLoop);

    gameOverPopup.style.display = "none";

    startButton.style.display = "inline-block";

    restartButton.style.display = "none";

    isRunning = false;

});