// A grid-based two-player snake game
let gridWidth = 50;
let gridHeight = 50;
let gameStarted = false;
let startingSegments = 10;

// Blue snake starts at the top middle and uses WASD.
let blueStartX = gridWidth / 2;
let blueStartY = 2;
let blueDirection = 'down';
let blueSegments = [];

// Orange snake starts at the bottom middle and uses the arrow keys.
let orangeStartX = gridWidth / 2;
let orangeStartY = gridHeight -2;
let orangeDirection = 'up';
let orangeSegments = [];

function setup() {
  createCanvas(500, 500);
  frameRate(10);
  textAlign(CENTER, CENTER);
  textSize(2);

  describe(
    'Two-player Snake game. The blue snake uses WASD and the orange snake uses the arrow keys.'
  );
}

function draw() {
  background(3, 0, 46);
  scale(width / gridWidth, height / gridHeight);

  if (gameStarted === false) {
    showStartScreen();
  } else {
    translate(0.5, 0.5);
    showSegments();
    updateSegments();
    checkForCollision();
  }
}

function showStartScreen() {
  noStroke();
  fill(32);
  rect(2, gridHeight / 2 - 5, gridWidth - 4, 12, 2);
  fill(255);
  text(
    'Click to play.\nBlue: WASD  |  Orange: Arrow keys',
    gridWidth / 2,
    gridHeight / 2
  );
  noLoop();
}

function mousePressed() {
  if (gameStarted === false) {
    startGame();
  }
}

function startGame() {
  blueSegments = [];
  orangeSegments = [];

  // Create both snakes with their starting segments.
  for (let i = 0; i < startingSegments; i++) {
    blueSegments.unshift(createVector(blueStartX - i, blueStartY));
    orangeSegments.unshift(createVector(orangeStartX - i, orangeStartY));
  }

  blueDirection = 'down';
  orangeDirection = 'up';
  gameStarted = true;
  loop();
}

function showSegments() {
  noFill();

  stroke(143, 217, 251);
  beginShape();
  for (let segment of blueSegments) {
    vertex(segment.x, segment.y);
  }
  endShape();

  stroke(255, 165, 0);
  beginShape();
  for (let segment of orangeSegments) {
    vertex(segment.x, segment.y);
  }
  endShape();
}

function updateSegments() {
  updateSnake(blueSegments, blueDirection);
  updateSnake(orangeSegments, orangeDirection);
}

function updateSnake(segments, currentDirection) {
  segments.pop();
  let head = segments[0].copy();
  segments.unshift(head);

  switch (currentDirection) {
    case 'right':
      head.x++;
      break;
    case 'up':
      head.y--;
      break;
    case 'left':
      head.x--;
      break;
    case 'down':
      head.y++;
      break;
  }
}

function checkForCollision() {
  if (snakeHitWall(blueSegments) || selfColliding(blueSegments) ||
      snakesColliding(blueSegments, orangeSegments)) {
    gameOver('Blue');
  } else if (snakeHitWall(orangeSegments) || selfColliding(orangeSegments) ||
             snakesColliding(orangeSegments, blueSegments)) {
    gameOver('Orange');
  }
}

function snakeHitWall(segments) {
  let head = segments[0];
  return head.x >= gridWidth || head.x < 0 ||
         head.y >= gridHeight || head.y < 0;
}

function gameOver(loser) {
  noStroke();
  fill(32);
  rect(2, gridHeight / 2 - 5, gridWidth - 4, 12, 2);
  fill(255);
  text(
    `${loser} snake lost!\nClick to play again.`,
    gridWidth / 2,
    gridHeight / 2
  );
  gameStarted = false;
  noLoop();
}

function selfColliding(segments) {
  let head = segments[0];
  for (let segment of segments.slice(1)) {
    if (segment.equals(head)) {
      return true;
    }
  }
  return false;
}

function snakesColliding(firstSnake, secondSnake) {
  let head = firstSnake[0];
  for (let segment of secondSnake) {
    if (segment.equals(head)) {
      return true;
    }
  }
  return false;
}

function keyPressed() {
  // Blue snake: WASD
  switch (keyCode) {
    case 65:
      if (blueDirection !== 'right') blueDirection = 'left';
      break;
    case 87:
      if (blueDirection !== 'down') blueDirection = 'up';
      break;
    case 68:
      if (blueDirection !== 'left') blueDirection = 'right';
      break;
    case 83:
      if (blueDirection !== 'up') blueDirection = 'down';
      break;
  }

  // Orange snake: arrow keys
  switch (keyCode) {
    case LEFT_ARROW:
      if (orangeDirection !== 'right') orangeDirection = 'left';
      break;
    case RIGHT_ARROW:
      if (orangeDirection !== 'left') orangeDirection = 'right';
      break;
    case UP_ARROW:
      if (orangeDirection !== 'down') orangeDirection = 'up';
      break;
    case DOWN_ARROW:
      if (orangeDirection !== 'up') orangeDirection = 'down';
      break;
  }

  return false;
}