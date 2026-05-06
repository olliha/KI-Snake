const canvas = document.getElementById('snakeCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const gameOverScreen = document.getElementById('game-over');

// Einstellungen
const gridSize = 20;
const tileCount = 20;
canvas.width = gridSize * tileCount;
canvas.height = gridSize * tileCount;

let score = 0;
let dx = 1; 
let dy = 0; 
let nextDx = 1;
let nextDy = 0;

let snake = [
    {x: 10, y: 10},
    {x: 9, y: 10},
    {x: 8, y: 10}
];
let previousSnake = JSON.parse(JSON.stringify(snake));

let food = {x: 15, y: 15};
let gameSpeed = 150; 
let lastUpdateTime = 0;
let isGameOver = false;

// Partikel-System
let particles = [];
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = Math.random() * 4 + 2;
        this.speedX = (Math.random() - 0.5) * 8;
        this.speedY = (Math.random() - 0.5) * 8;
        this.life = 1.0; // Lebensdauer von 1.0 bis 0.0
        this.decay = Math.random() * 0.02 + 0.02;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
    }
    draw() {
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
    }
}

// Sound-System (Web Audio API für prozedurale Sounds)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    if (type === 'eat') {
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(440, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
    } else if (type === 'die') {
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(220, audioCtx.currentTime);
        oscillator.frequency.linearRampToValueAtTime(50, audioCtx.currentTime + 0.5);
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.5);
    }
}

function createExplosion(x, y, color) {
    for (let i = 0; i < 15; i++) {
        particles.push(new Particle(x, y, color));
    }
}

function main(currentTime) {
    if (isGameOver) return;
    window.requestAnimationFrame(main);

    let deltaTime = currentTime - lastUpdateTime;
    if (deltaTime >= gameSpeed) {
        update();
        lastUpdateTime = currentTime;
        deltaTime = 0;
    }

    const interpolationProgress = deltaTime / gameSpeed;
    draw(interpolationProgress);
}

function update() {
    previousSnake = JSON.parse(JSON.stringify(snake));

    dx = nextDx;
    dy = nextDy;

    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    if (head.x >= tileCount) head.x = 0;
    if (head.x < 0) head.x = tileCount - 1;
    if (head.y >= tileCount) head.y = 0;
    if (head.y < 0) head.y = tileCount - 1;

    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver();
        return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.innerText = score;
        
        // Effekte beim Essen
        createExplosion(food.x * gridSize + gridSize/2, food.y * gridSize + gridSize/2, '#ff4b2b');
        playSound('eat');
        
        spawnFood();
        if (gameSpeed > 60) gameSpeed -= 2;
    } else {
        snake.pop();
    }

    // Partikel aktualisieren
    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => p.update());
}

function getInterpolatedPos(prev, curr, progress) {
    let diffX = curr.x - prev.x;
    let diffY = curr.y - prev.y;
    if (Math.abs(diffX) > 1) diffX = diffX > 0 ? diffX - tileCount : diffX + tileCount;
    if (Math.abs(diffY) > 1) diffY = diffY > 0 ? diffY - tileCount : diffY + tileCount;

    return {
        x: prev.x + diffX * progress,
        y: prev.y + diffY * progress
    };
}

function draw(progress) {
    ctx.fillStyle = '#12171f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Partikel zeichnen
    particles.forEach(p => p.draw());

    // Futter
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff4b2b';
    ctx.fillStyle = '#ff4b2b';
    ctx.beginPath();
    ctx.arc(food.x * gridSize + gridSize/2, food.y * gridSize + gridSize/2, gridSize/2 - 2, 0, Math.PI * 2);
    ctx.fill();

    // Schlange
    snake.forEach((segment, index) => {
        const isHead = index === 0;
        const prevSegment = previousSnake[index] || segment;
        const interpPos = getInterpolatedPos(prevSegment, segment, progress);

        const gradient = ctx.createLinearGradient(
            interpPos.x * gridSize, interpPos.y * gridSize,
            (interpPos.x + 1) * gridSize, (interpPos.y + 1) * gridSize
        );
        gradient.addColorStop(0, '#00f2fe');
        gradient.addColorStop(1, '#4facfe');

        ctx.shadowBlur = isHead ? 20 : 10;
        ctx.shadowColor = '#00f2fe';
        ctx.fillStyle = gradient;
        
        const r = 8;
        const x = interpPos.x * gridSize + 1;
        const y = interpPos.y * gridSize + 1;
        const w = gridSize - 2;
        const h = gridSize - 2;

        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
        ctx.fill();
    });
}

function spawnFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
    if (snake.some(segment => segment.x === food.x && segment.y === food.y)) {
        spawnFood();
    }
}

function gameOver() {
    isGameOver = true;
    playSound('die');
    gameOverScreen.classList.remove('hidden');
}

function resetGame() {
    score = 0;
    scoreElement.innerText = score;
    snake = [{x: 10, y: 10}, {x: 9, y: 10}, {x: 8, y: 10}];
    previousSnake = JSON.parse(JSON.stringify(snake));
    dx = 1; dy = 0;
    nextDx = 1; nextDy = 0;
    gameSpeed = 150;
    isGameOver = false;
    particles = [];
    lastUpdateTime = performance.now();
    spawnFood();
    gameOverScreen.classList.add('hidden');
    window.requestAnimationFrame(main);
}

window.addEventListener('keydown', e => {
    // Audio Context starten (Browser-Restriktion)
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    switch (e.key) {
        case 'ArrowUp': if (dy !== 1) { nextDx = 0; nextDy = -1; } break;
        case 'ArrowDown': if (dy !== -1) { nextDx = 0; nextDy = 1; } break;
        case 'ArrowLeft': if (dx !== 1) { nextDx = -1; nextDy = 0; } break;
        case 'ArrowRight': if (dx !== -1) { nextDx = 1; nextDy = 0; } break;
    }
});

spawnFood();
lastUpdateTime = performance.now();
window.requestAnimationFrame(main);
