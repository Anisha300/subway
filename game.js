// Game variables
let player, obstacles = [], score = 0;
let gameState = 'PLAY';

// Setup the game
function setup() {
    createCanvas(400, 600);
    player = new Player();
}

// Draw the game
function draw() {
    if (gameState === 'PLAY') {
        background(220);
        player.update();
        player.show();
        handleObstacles();
        displayScore();
        if (detectCollision()) {
            gameState = 'GAME OVER';
        }
    } else {
        displayGameOver();
    }
}

// Handle player movement
function keyPressed() {
    if (key === ' ') {
        player.jump();
    }
}

// Player class
class Player {
    constructor() {
        this.x = 50;
        this.y = height - 60;
        this.gravity = 1;
        this.velocity = 0;
    }
    update() {
        this.velocity += this.gravity;
        this.y += this.velocity;
        if (this.y > height - 60) {
            this.y = height - 60;
            this.velocity = 0;
        }
    }
    jump() {
        if (this.y == height - 60) {
            this.velocity -= 15;
        }
    }
    show() {
        fill(0);
        rect(this.x, this.y, 50, 50);
    }
}

// Handle obstacles
function handleObstacles() {
    if (frameCount % 60 === 0) {
        obstacles.push(new Obstacle());
    }
    for (let i = obstacles.length - 1; i >= 0; i--) {
        obstacles[i].update();
        obstacles[i].show();
        if (obstacles[i].offscreen()) {
            obstacles.splice(i, 1);
            score++;
        }
    }
}

// Obstacle class
class Obstacle {
    constructor() {
        this.x = width;
        this.y = height - 60;
        this.width = 30;
        this.height = random(50, 100);
    }
    update() {
        this.x -= 6;
    }
    show() {
        fill(255, 0, 0);
        rect(this.x, this.y, this.width, this.height);
    }
    offscreen() {
        return this.x < -this.width;
    }
}

// Detect collision
function detectCollision() {
    for (let obs of obstacles) {
        if (obs.x < player.x + 50 && obs.x + obs.width > player.x && obs.y < player.y + 50 && obs.y + obs.height > player.y) {
            return true;
        }
    }
    return false;
}

// Display score
function displayScore() {
    fill(0);
    textSize(20);
    text('Score: ' + score, 10, 30);
}

// Game over display
function displayGameOver() {
    fill(0);
    textSize(50);
    text('GAME OVER', 50, height / 2);
    textSize(20);
    text('Final Score: ' + score, 90, height / 2 + 40);
}