const player = document.getElementById('player');
const jhayco = document.getElementById('jhayco');
const gameArea = document.getElementById('game-area');
const bgMusic = document.getElementById('music');

let playerSpeed = parseInt(document.getElementById('playerSpeedRange').value);
let jhaycoSpeed = parseFloat(document.getElementById('enemySpeedRange').value);

let playerPosition = { x: 100, y: 100 };
let jhaycoPosition = { x: 400, y: 400 };

document.getElementById('playerSpeedRange').addEventListener('input', (e) => {
  playerSpeed = parseInt(e.target.value);
  document.getElementById('playerSpeedValue').textContent = playerSpeed;
});

document.getElementById('enemySpeedRange').addEventListener('input', (e) => {
  jhaycoSpeed = parseFloat(e.target.value);
  document.getElementById('enemySpeedValue').textContent = jhaycoSpeed;
});

document.getElementById('musicToggle').addEventListener('change', (e) => {
  if (e.target.checked) bgMusic.play();
  else bgMusic.pause();
});

window.addEventListener('keydown', (event) => {
  switch (event.key) {
    case 'ArrowUp':
      if (playerPosition.y > 0) playerPosition.y -= playerSpeed;
      break;
    case 'ArrowDown':
      if (playerPosition.y < gameArea.clientHeight - 50) playerPosition.y += playerSpeed;
      break;
    case 'ArrowLeft':
      if (playerPosition.x > 0) playerPosition.x -= playerSpeed;
      break;
    case 'ArrowRight':
      if (playerPosition.x < gameArea.clientWidth - 50) playerPosition.x += playerSpeed;
      break;
  }
  updatePositions();
});

function moveJhayco() {
  if (jhaycoPosition.x < playerPosition.x) jhaycoPosition.x += jhaycoSpeed;
  else if (jhaycoPosition.x > playerPosition.x) jhaycoPosition.x -= jhaycoSpeed;

  if (jhaycoPosition.y < playerPosition.y) jhaycoPosition.y += jhaycoSpeed;
  else if (jhaycoPosition.y > playerPosition.y) jhaycoPosition.y -= jhaycoSpeed;

  updatePositions();
  checkCollision();
}

function updatePositions() {
  player.style.transform = `translate(${playerPosition.x}px, ${playerPosition.y}px)`;
  jhayco.style.transform = `translate(${jhaycoPosition.x}px, ${jhaycoPosition.y}px)`;
}

function checkCollision() {
  if (
    Math.abs(playerPosition.x - jhaycoPosition.x) < 50 &&
    Math.abs(playerPosition.y - jhaycoPosition.y) < 50
  ) {
    alert('¡Jhayco te atrapó!');
    playerPosition = { x: 100, y: 100 };
    jhaycoPosition = { x: 400, y: 400 };
    updatePositions();
  }
}

function gameLoop() {
  moveJhayco();
  requestAnimationFrame(gameLoop);
}

gameLoop();
