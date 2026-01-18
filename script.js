const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Load gambar burung
const birdImg = new Image();
birdImg.src = "https://www.pikpng.com/pngl/b/103-1035690_big-image-gambar-burung-kartun-png-clipart.png";

let bird, pipes, frame, score, gameOver;

function resetGame() {
    bird = {
        x: 60,
        y: 200,
        width: 50,
        height: 40,
        gravity: 0.5,
        lift: -8,
        velocity: 0
    };

    pipes = [];
    frame = 0;
    score = 0;
    gameOver = false;
}

// Kontrol
document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
        if (gameOver) {
            resetGame();
        } else {
            bird.velocity = bird.lift;
        }
    }
});

document.addEventListener("click", () => {
    if (!gameOver) bird.velocity = bird.lift;
});

// Update logic
function update() {
    if (gameOver) return;

    frame++;
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    if (frame % 90 === 0) {
        let gap = 130;
        let top = Math.random() * 200 + 40;
        pipes.push({
            x: canvas.width,
            top: top,
            bottom: canvas.height - top - gap,
            width: 50,
            passed: false
        });
    }

    pipes.forEach(pipe => {
        pipe.x -= 2;

        if (!pipe.passed && pipe.x + pipe.width < bird.x) {
            score++;
            pipe.passed = true;
        }

        if (
            bird.x < pipe.x + pipe.width &&
            bird.x + bird.width > pipe.x &&
            (bird.y < pipe.top ||
             bird.y + bird.height > canvas.height - pipe.bottom)
        ) {
            gameOver = true;
        }
    });

    if (bird.y + bird.height > canvas.height || bird.y < 0) {
        gameOver = true;
    }
}

// Draw
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Burung (gambar)
    ctx.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);

    // Pipa
    ctx.fillStyle = "green";
    pipes.forEach(pipe => {
        ctx.fillRect(pipe.x, 0, pipe.width, pipe.top);
        ctx.fillRect(pipe.x, canvas.height - pipe.bottom, pipe.width, pipe.bottom);
    });

    // Score
    ctx.fillStyle = "#000";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 30);

    // Game Over
    if (gameOver) {
        ctx.fillStyle = "red";
        ctx.font = "30px Arial";
        ctx.textAlign = "center";
        ctx.fillText("GAME OVER", canvas.width / 2, 220);
        ctx.font = "16px Arial";
        ctx.fillText("Tekan SPASI untuk mengulang", canvas.width / 2, 255);
        ctx.textAlign = "left";
    }
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

resetGame();
gameLoop();
