    const blockSize = 25;
    const rows = 20;
    const cols = 20;
    let board;
    let context;

    let snakeX = blockSize * 2;
    let snakeY = blockSize * 2;

    let foodX;
    let foodY;

    let velocityX = 0;
    let velocityY = 0;

    let snakeBody= [];

    let gameOver = false;

    let score = 0;
    const scoreText = document.getElementById("score");

    const audio = document.getElementById("music");
    const muteBtn = document.getElementById("mute-btn");

    window.onload = function () {
        let speed = Number(localStorage.getItem("speed")) || 120;

        document.getElementById("restart-btn").addEventListener("click", resetGame);

        board = document.getElementById("gameBoard");
        board.width = cols * blockSize;
        board.height = rows * blockSize;
        context = board.getContext("2d");
        muteBtn.addEventListener("click", mute);

        placeFood();
        document.addEventListener("keyup", changeDirection);
        setInterval(update, speed);
    }

    function update() {
        if (gameOver) {
            context.fillStyle = "white";
            context.font = "50px Arial";
            context.fillText("GAME OVER", 100, 300);
            return;
        }

        context.fillStyle = "green";
        context.fillRect(0, 0, board.width, board.height);

        context.fillStyle = "red";
        context.fillRect(foodX, foodY, blockSize, blockSize);

        if (snakeX === foodX && snakeY === foodY) {
            snakeBody.push([foodX, foodY]);
            placeFood();
            score++;
            scoreText.textContent = score;
        }

        for (let i = snakeBody.length-1; i > 0; i--) {
            snakeBody[i] = snakeBody[i-1];
        }
        if (snakeBody.length) {
            snakeBody[0] = [snakeX, snakeY];
        }

        context.fillStyle = "black";
        snakeX += velocityX * blockSize;
        snakeY += velocityY * blockSize;
        context.fillRect(snakeX, snakeY, blockSize, blockSize);
        for (let i = 0; i < snakeBody.length; i++) {
            context.fillRect(snakeBody[i][0], snakeBody[i][1], blockSize,blockSize);
        }

        if (snakeX < 0 || snakeX > board.width || snakeY > board.height || snakeY < 0 ) {
            gameOver = true;
            return;
        }

        for (let i = 0; i < snakeBody.length; i++) {
            if (snakeX === snakeBody[i][0] && snakeY === snakeBody[i][1]){
                gameOver = true;
                return;
            }
        }
    }

    function changeDirection(e) {
        if (e.key === "ArrowUp" && velocityY !== 1) {
            velocityX = 0;
            velocityY = -1;
        }
        else if (e.key === "ArrowDown" && velocityY !== -1) {
            velocityX = 0;
            velocityY = 1;
        }
        else if (e.key === "ArrowRight" && velocityX !== -1) {
            velocityX = 1;
            velocityY = 0;
        }
        else if (e.key === "ArrowLeft" && velocityX !== 1) {
            velocityX = -1;
            velocityY = 0;
        }
    }

    function  placeFood() {
        foodX = Math.floor(Math.random() * cols) * blockSize;
        foodY = Math.floor(Math.random() * rows) * blockSize;
    }

    function resetGame() {

        snakeX = blockSize * 2;
        snakeY = blockSize * 2;

        velocityX = 0;
        velocityY = 0;

        snakeBody = [];

        score = 0;
        scoreText.textContent = score;

        gameOver = false;

        placeFood();
    }

    function mute(){
        audio.muted = !audio.muted;

        muteBtn.textContent = audio.muted ? '🔇' : '🔊';
    }


