// Light Cycle game based on Tron (1982)
//Grid size settings
let gridWidth = 50; 
let gridHeight = 50;
let gameStarted = false;
let blueScore = 0;
let orangeScore = 0;
let gameOverMessage = '';

let gameAreaOffset = 175;
let gameAreaSize = 500;

// Blue Light Cycle starts at the top middle and uses WASD.
let blueStartX = gridWidth / 2;
let blueStartY = 6;
let blueDirection = 'down';
let blueSegments = [];

// Orange Light Cycle starts at the bottom middle and uses the arrow keys.
let orangeStartX = gridWidth / 2;
let orangeStartY = gridHeight - 6;
let orangeDirection = 'up';
let orangeSegments = [];
// Start of the game explaining which player is which
function setup() {
  createCanvas(500, 850);
  frameRate(10);
  textAlign(CENTER, CENTER);
  textSize(2);

  describe(
    'Two-player Light Cycle game. The blue Light Cycle uses WASD and the orange Light Cycle uses the arrow keys.'
  );
}
// The original Tron had a Grid pattern, this is a start on trying to replicate that
function draw() {
  background(0);
  push();
  translate(0, gameAreaOffset);
  scale(gameAreaSize / gridWidth, gameAreaSize / gridHeight);
  showBackgroundPanels();
// This will keep score
  if (gameStarted === false) {
    showStartScreen();
  } else {
    translate(0.5, 0.5);
    updateSegments();
    showSegments();
    checkForCollision();
  }
  pop();
  showScoreTracker();
  showGameOverMessage();
}

function showScoreTracker() {
  noStroke();
  fill(0, 0, 255);
  textSize(32);
  textAlign(LEFT, TOP);
  text(`B1:${blueScore}`, 20, 20);
  textAlign(RIGHT, TOP);
  text(`O2:${orangeScore}`, width - 20, 20);
}
// When one player loses, a game over sign will show
function showGameOverMessage() {
  if (gameOverMessage !== '') {
    noStroke();
    fill(255);
    textSize(24);
    textAlign(CENTER, CENTER);
    text(gameOverMessage, width / 2, 120);
  }
}
//This is adding the Grid pattern
function showBackgroundPanels() {
  let panelCount = 9;
  let panelSize = 4.6;
  let panelGap = 0.5;
  let panelGridSize = panelCount * panelSize + (panelCount - 1) * panelGap;
  let panelOffset = getPanelOffset();

  noStroke();
  fill(55);
  rect(0, 0, panelOffset, gridHeight);
  rect(gridWidth - panelOffset, 0, panelOffset, gridHeight);
  rect(0, 0, gridWidth, panelOffset);
  rect(0, gridHeight - panelOffset, gridWidth, panelOffset);

  fill(3, 0, 46);
  for (let row = 0; row < panelCount; row++) {
    for (let column = 0; column < panelCount; column++) {
      let x = panelOffset + column * (panelSize + panelGap);
      let y = panelOffset + row * (panelSize + panelGap);
      rect(x, y, panelSize, panelSize);
    }
  }
}
//Start Screen with explantaion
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
// Game starts when it detects a mouse bieng clicked
function mousePressed() {
  if (gameStarted === false) {
    startGame();
  }
}
// Setting the positions/orientations of the Light Cycles
function startGame() {
  blueSegments = createStraightSegments(blueStartX, blueStartY, 'down');
  orangeSegments = createStraightSegments(orangeStartX, orangeStartY, 'up');

  blueDirection = 'down';
  orangeDirection = 'up';
  gameOverMessage = '';
  gameStarted = true;
  loop();
}

function createStraightSegments(startX, startY, direction) {
  let step = direction === 'down' ? -1 : 1;
  return [
    createVector(startX, startY),
    createVector(startX, startY + step),
    createVector(startX, startY + step * 2),
    createVector(startX, startY + step * 3)
  ];
}
// Making the Light Cycle (originally Snakes) square
// This code allows the Light Cycles to have the trail stationary as they move
function showSegments() {
  noFill();
  strokeCap(SQUARE);
  strokeJoin(MITER);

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
  updateLightCycle(blueSegments, blueDirection);
  updateLightCycle(orangeSegments, orangeDirection);
}

function updateLightCycle(segments, currentDirection) {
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
// adding collision settings for when they come into contact with eachother
function checkForCollision() {
  if (lightCycleHitWall(blueSegments) || selfColliding(blueSegments) ||
      lightCyclesColliding(blueSegments, orangeSegments)) {
    gameOver('Blue');
  } else if (lightCycleHitWall(orangeSegments) || selfColliding(orangeSegments) ||
             lightCyclesColliding(orangeSegments, blueSegments)) {
    gameOver('Orange');
  }
}
//adding boundaries so that the cycles cant go past the grey border
function lightCycleHitWall(segments) {
  let head = segments[0];
  let panelOffset = getPanelOffset();
  return head.x >= gridWidth - panelOffset || head.x < panelOffset ||
         head.y >= gridHeight - panelOffset || head.y < panelOffset;
}
//Lose screen
function gameOver(loser) {
  if (loser === 'Blue') {
    orangeScore++;
  } else {
    blueScore++;
  }

  gameOverMessage = `${loser} Light Cycle lost! Click to play again.`;
  gameStarted = false;
  noLoop();
}
//This makes the light cycles colliding into one another more acurate
function selfColliding(segments) {
  let head = segments[0];
  for (let segment of segments.slice(1)) {
    if (segment.equals(head)) {
      return true;
    }
  }
  return false;
}
// This checks if the light cycles collide with eachother
function lightCyclesColliding(firstLightCycle, secondLightCycle) {
  let headStart = firstLightCycle[1];
  let headEnd = firstLightCycle[0];

  for (let index = 0; index < secondLightCycle.length - 1; index++) {
    if (segmentsIntersect(
      headStart,
      headEnd,
      secondLightCycle[index],
      secondLightCycle[index + 1]
    )) {
      return true;
    }
  }
  return false;
}
// This checks if the light cycles collide with eachother
function segmentsIntersect(firstStart, firstEnd, secondStart, secondEnd) {
  let firstCrossSecondStart = cross(
    firstStart,
    firstEnd,
    secondStart
  );
  let firstCrossSecondEnd = cross(
    firstStart,
    firstEnd,
    secondEnd
  );
  let secondCrossFirstStart = cross(
    secondStart,
    secondEnd,
    firstStart
  );
  let secondCrossFirstEnd = cross(
    secondStart,
    secondEnd,
    firstEnd
  );

  if (
    firstCrossSecondStart * firstCrossSecondEnd < 0 &&
    secondCrossFirstStart * secondCrossFirstEnd < 0
  ) {
    return true;
  }

  return (
    firstCrossSecondStart === 0 &&
    pointOnSegment(secondStart, firstStart, firstEnd)
  ) ||
    (
      firstCrossSecondEnd === 0 &&
      pointOnSegment(secondEnd, firstStart, firstEnd)
    ) ||
    (
      secondCrossFirstStart === 0 &&
      pointOnSegment(firstStart, secondStart, secondEnd)
    ) ||
    (
      secondCrossFirstEnd === 0 &&
      pointOnSegment(firstEnd, secondStart, secondEnd)
    );
}
// This checks if the light cycles collide with eachother
function cross(start, end, point) {
  return (
    (end.x - start.x) * (point.y - start.y) -
    (end.y - start.y) * (point.x - start.x)
  );
}

function pointOnSegment(point, segmentStart, segmentEnd) {
  return (
    point.x >= Math.min(segmentStart.x, segmentEnd.x) &&
    point.x <= Math.max(segmentStart.x, segmentEnd.x) &&
    point.y >= Math.min(segmentStart.y, segmentEnd.y) &&
    point.y <= Math.max(segmentStart.y, segmentEnd.y)
  );
}

function getPanelOffset() {
  let panelCount = 9;
  let panelSize = 4.6;
  let panelGap = 0.5;
  let panelGridSize = panelCount * panelSize + (panelCount - 1) * panelGap;
  return (gridWidth - panelGridSize) / 2;
}

function keyPressed() {
  // Blue Light Cycle: WASD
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

  // Orange Light Cycle: arrow keys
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