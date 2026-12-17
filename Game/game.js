const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const gameOverScreen = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;

let player;
let objects = [];
let score = 0;
let highScore = Number(localStorage.getItem("dodgeHighScore")) || 0;

let gameOver = false;
let gameSpeed = 3;
let spawnTimer = 0;
let lastTime = 0;
let animationId;

let moveLeft = false;
let moveRight = false;

// Display high score
highScoreDisplay.innerText = "High Score: " + highScore;

// Player
function createPlayer() {
    return {
        x: WIDTH / 2 - 20,
        y: HEIGHT - 65,
        width: 40,
        height: 40,
        speed: 6
    };
}

// Start game
function startGame() {
    cancelAnimationFrame(animationId);

    player = createPlayer();
    objects = [];

    score = 0;
    gameSpeed = 3;
    spawnTimer = 0;
    lastTime = 0;
    gameOver = false;

    moveLeft = false;
    moveRight = false;

    scoreDisplay.innerText = "Score: 0";
    gameOverScreen.style.display = "none";

    draw();

    animationId = requestAnimationFrame(gameLoop);
}

// Create falling objects
function createObject() {
    const size = 25 + Math.random() * 15;

    objects.push({
        x: Math.random() * (WIDTH - size),
        y: -size,
        width: size,
        height: size,
        speed: gameSpeed + Math.random() * 2
    });
}

// Move player
function updatePlayer(step) {
    if (moveLeft) {
        player.x -= player.speed * step;
    }

    if (moveRight) {
        player.x += player.speed * step;
    }

    player.x = Math.max(
        0,
        Math.min(WIDTH - player.width, player.x)
    );
}

// Collision detection
function checkCollision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

// Update game
function update(delta) {
    if (gameOver) return;

    const step = delta / 16.67;

    updatePlayer(step);

    // Create objects
    spawnTimer += delta;

    if (spawnTimer > 800) {
        createObject();
        spawnTimer = 0;
    }

    // Move objects
    for (let object of objects) {

        object.y += object.speed * step;

        // Check collision
        if (checkCollision(player, object)) {
            endGame();
            return;
        }

        // Increase score when object is avoided
        if (!object.passed && object.y > HEIGHT) {
            object.passed = true;
            score++;

            scoreDisplay.innerText = "Score: " + score;

            // Increase difficulty
            gameSpeed = Math.min(12, 3 + score * 0.15);
        }
    }

    // Remove objects outside canvas
    objects = objects.filter(
        object => object.y < HEIGHT + object.height
    );
}

// Draw everything
function draw() {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    // Background
    ctx.fillStyle = "#333";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Background stars
    ctx.fillStyle = "#555";

    for (let i = 0; i < 25; i++) {
        const x = (i * 73) % WIDTH;
        const y = (i * 97) % HEIGHT;

        ctx.fillRect(x, y, 2, 2);
    }

    // Draw player
    ctx.fillStyle = "#00ffcc";

    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );

    // Player details
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(
        player.x + 8,
        player.y + 8,
        7,
        7
    );

    ctx.fillRect(
        player.x + 25,
        player.y + 8,
        7,
        7
    );

    // Draw falling objects
    objects.forEach(object => {

        ctx.fillStyle = "#ff3333";

        ctx.beginPath();

        ctx.arc(
            object.x + object.width / 2,
            object.y + object.height / 2,
            object.width / 2,
            0,
            Math.PI * 2
        );

        ctx.fill();
    });
}

// Game loop
function gameLoop(timestamp) {
    if (gameOver) return;

    const delta = lastTime
        ? Math.min(timestamp - lastTime, 50)
        : 16.67;

    lastTime = timestamp;

    update(delta);
    draw();

    if (!gameOver) {
        animationId = requestAnimationFrame(gameLoop);
    }
}

// Game over
function endGame() {
    gameOver = true;

    cancelAnimationFrame(animationId);

    if (score > highScore) {
        highScore = score;

        localStorage.setItem(
            "dodgeHighScore",
            highScore
        );

        highScoreDisplay.innerText =
            "High Score: " + highScore;
    }

    finalScore.innerText = "Your Score: " + score;

    gameOverScreen.style.display = "block";
}

// Keyboard controls
document.addEventListener("keydown", function(e) {

    if (e.key === "ArrowLeft") {
        e.preventDefault();
        moveLeft = true;
    }

    if (e.key === "ArrowRight") {
        e.preventDefault();
        moveRight = true;
    }
});

document.addEventListener("keyup", function(e) {

    if (e.key === "ArrowLeft") {
        moveLeft = false;
    }

    if (e.key === "ArrowRight") {
        moveRight = false;
    }
});

// Mobile controls
function setupButton(buttonId, direction) {
    const button = document.getElementById(buttonId);

    const press = (e) => {
        e.preventDefault();

        if (direction === "left") {
            moveLeft = true;
        } else {
            moveRight = true;
        }
    };

    const release = (e) => {
        e.preventDefault();

        if (direction === "left") {
            moveLeft = false;
        } else {
            moveRight = false;
        }
    };

    button.addEventListener("pointerdown", press);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointerleave", release);
    button.addEventListener("pointercancel", release);
}

setupButton("leftBtn", "left");
setupButton("rightBtn", "right");

// Restart game
function restartGame() {
    startGame();
}

// Start automatically
startGame();

