let floorPos_y;
let gameChar_x;
let gameChar_y;
let jumpVelocity = 0;
let gravity = 0.6; // Gravity acceleration

let canyons;

let collectables;
let pyramid;
let cloud = [];
let lava;
let game_score;
let lives;
let enemies = [];
let collectSound;
let hitSound;
let fallSound;
let gameOverSound;
let winSound;
let bgMusic;
let isGameOverSoundPlayed = false;
let isWinSoundPlayed = false;


let isLeft;
let isRight;
let isFalling;
let isPlummeting;

function preload() {
  soundFormats('mp3', 'wav');
  collectSound = loadSound('assets/collect.wav');
  hitSound = loadSound('assets/hit.wav');
  fallSound = loadSound('assets/fall.wav');
  gameOverSound = loadSound('assets/gameOver.wav');
  winSound = loadSound('assets/win.wav');
  bgMusic = loadSound('assets/background.wav');
}
function setup() {
 

  createCanvas(windowWidth - 5, windowHeight - 5);

  floorPos_y = 432;
  gameChar_x = 50;
  gameChar_y = floorPos_y;

  canyons = [
    { x_pos: 0, width: 100 },
    { x_pos: 980, width: 100 },
    { x_pos: 1800, width: 120 },
    { x_pos: 2500, width: 90 }
  ];
  collectables = [
    { x_pos: 200, y_pos: 390, size: 50, isFound: false },
    { x_pos: 500, y_pos: 390, size: 50, isFound: false },
    { x_pos: 800, y_pos: 390, size: 50, isFound: false },
    { x_pos: 1050, y_pos: 380, size: 50, isFound: false },
    { x_pos: 1300, y_pos: 390, size: 50, isFound: false },
    { x_pos: 1600, y_pos: 390, size: 50, isFound: false }
  ];
  pyramid = { x_pos: 100, y_pos: 100 };
  lava = { x_pos: 0, y_pos: 100, width: 100, height: 100 };
  game_score = 0;
  lives = 3;
  enemies = [];
  enemies.push(new Enemy(600, floorPos_y, 100));
  enemies.push(new Enemy(1200, floorPos_y, 150));


  isFalling = false;
  isPlummeting = false;
  isLeft = false;
  isRight = false;
  jumpVelocity = 0;

  for (let i = 0; i < 10; i++) {
    cloud.push({
      x_pos: random(0, width),
      y_pos: random(50, 150),
      size: random(30, 70),
      speed: random(0.2, 0.8)
    });
  }

  bgMusic.loop();
  bgMusic.setVolume(0.5);

}

function draw() {
  drawBackground();

  push();
  translate(-gameChar_x + width/2, 0);
  drawScenery();        // floor, dunes, pyramids, camel, cactus
  drawClouds();
  drawCanyons();
  drawLava();
  drawCollectables();
  drawEnemies();
  drawGameCharacter();// all 6 poses
  handleMovement();
  pop();

  handleGravity();
  handleGameState();    // game over / level complete
  drawHUD();
}

function drawCanyons() {
   for (let i = 0; i < canyons.length; i++) {
    
       
  // Sound trigger logic
  if (gameChar_x > canyons[i].x_pos + 980 && gameChar_x < canyons[i].x_pos + 980 + canyons[i].width && gameChar_y >= floorPos_y) {
    if (!isPlummeting) {
      fallSound.play();
      isPlummeting = true;
    } 
  // Draw canyon at canyons[i].x_pos
  fill(116, 76, 28);
  rect(canyons[i].x_pos + 980, floorPos_y, canyons[i].width, height - floorPos_y);
   // cracks in canyon
  stroke(0);
  line(canyons[i].x_pos + 990, floorPos_y + 10, canyons[i].x_pos + 1005, floorPos_y + 30);
  line(canyons[i].x_pos + 1005, floorPos_y + 30, canyons[i].x_pos + 995, floorPos_y + 50);
  line(canyons[i].x_pos + 995, floorPos_y + 50, canyons[i]  .x_pos + 1010, floorPos_y + 70);
  line(canyons[i].x_pos + 1010, floorPos_y + 70, canyons[i].x_pos + 1000, floorPos_y + 90);
  line(canyons[i].x_pos + 1000, floorPos_y + 90, canyons[i].x_pos + 1015, floorPos_y + 110);
  line(canyons[i].x_pos + 1015, floorPos_y + 110, canyons[i].x_pos + 1005, floorPos_y + 130);
  line(canyons[i].x_pos + 1020, floorPos_y + 10, canyons[i].x_pos + 1035, floorPos_y + 30);
  line(canyons[i].x_pos + 1065, floorPos_y + 30, canyons[i].x_pos + 1055, floorPos_y + 50);
  line(canyons[i].x_pos + 1055, floorPos_y + 50, canyons[i].x_pos + 1070, floorPos_y + 70);
  line(canyons[i].x_pos + 1070, floorPos_y + 70, canyons[i].x_pos + 1060, floorPos_y + 90);
  line(canyons[i].x_pos + 1060, floorPos_y + 90, canyons[i].x_pos + 1075, floorPos_y + 110);
  line(canyons[i].x_pos + 1075, floorPos_y + 110, canyons[i].x_pos + 1065, floorPos_y + 130);
  // Check if player is over canyons[i]
  }
}
}
function drawLava() {
  lava.y_pos = 5 * Math.sin(-PI + frameCount * 0.01) * 8 + 40;
  noStroke();
  fill(255, 102, 0);
  rect(lava.x_pos + 980, lava.y_pos + 470, lava.width, 500);
 
}

function drawCollectables() {
  for (let i = 0; i < collectables.length; i++) {
    if (!collectables[i].isFound) {
      let floatingY = collectables[i].y_pos + (0.2 * Math.sin(frameCount * 0.1) * 15);
      if (dist(gameChar_x, gameChar_y - 30, collectables[i].x_pos, floatingY) < 45) {
        collectables[i].isFound = true;
        game_score += 1;
        collectSound.play();
      }
// collectable item
      stroke(0);
      fill(255, 0, 0);
      ellipse(collectables[i].x_pos, floatingY, collectables[i].size - 20, collectables[i].size - 20);
      fill(255, 255, 0);
      ellipse(collectables[i].x_pos, floatingY, collectables[i].size - 30, collectables[i].size - 30);

    }
  }
}


function handleMovement() {
    //If the game is over or won, only allow the Spacebar (keyCode 32)
  if (lives < 1 || game_score == collectables.length) {
    if (keyCode == 32) {
      resetGame();
    }
    return; //Prevent any other movement
  }

  //Put conditional statements to move the game character below here
  if (keyIsDown(LEFT_ARROW) && !isPlummeting) {
    gameChar_x -= 5;
  }
  if (keyIsDown(RIGHT_ARROW) && !isPlummeting) {
    gameChar_x += 5;
  }
 
 //level reset
  if (gameChar_y > height && lives > 0) {
    lives -= 1;
    if (lives > 0) {
      game_score = 0; // reset score
      gameChar_x = 50;
      gameChar_y = floorPos_y;
      isPlummeting = false;
      jumpVelocity = 0;
 
}
}

}
function handleGravity() {
    // Gravity and Falling Logic

jumpVelocity += gravity; // Apply gravity to velocity
gameChar_y += jumpVelocity; // Update position based on velocity

// Check if player is over the canyon
let isOverCanyon = (gameChar_x > canyon.x_pos + 980 && gameChar_x < canyon.x_pos + 980 + canyon.width);

if (gameChar_y >= floorPos_y && !isOverCanyon) {
  gameChar_y = floorPos_y; // Keep on floor
  jumpVelocity = 0; // Stop falling
  isFalling = false;
} else if (isPlummeting || isOverCanyon) {
  isFalling = true;
} else {
  isFalling = true;
}

if (lives < 1 || game_score == collectables.length) {
  bgMusic.stop();
}}
function handleGameState() {
    //GAME OVER Message
  if (lives < 1) {
    if (isGameOverSoundPlayed == false) {
      gameOverSound.play();
      isGameOverSoundPlayed = true;
    }
    textAlign(CENTER);
    fill(255, 0, 0);
    textSize(80);
    text("GAME OVER", width / 2, height / 2);
    fill(255);
    textSize(20);
    text("Press Space to restart", width / 2, height / 2 + 50);
    return; // This stops the rest of the draw loop from running
  }

  //YOU WON Message
  //Checks if score is 4 (all collectables found)
  if (game_score == collectables.length) {
    if (isWinSoundPlayed == false) {
      winSound.play();
      isWinSoundPlayed = true;
    }
    textAlign(CENTER);
    fill(0, 255, 0);
    textSize(80);
    text("YOU WON!", width / 2, height / 2);
    fill(255);
    textSize(20);
    text("Incredible Skills!", width / 2, height / 2 + 50);
    return; //Stops movement so player can celebrate
  }
}
function drawHUD() {
    textAlign(LEFT);
fill(255);
textSize(20);
text("Score: " + game_score, 20, 30);
text("Lives: " + lives, 20, 60);
}
function keyPressed() {

   //If the game is over or won, only allow the Spacebar (keyCode 32)
  if (lives < 1 || game_score == collectables.length) {
    if (keyCode == 32) {
      resetGame();
    }
    return; //Prevent any other movement
  }
  if (isPlummeting == true) {
    return;
  }
  
  if (keyCode == 38 && !isFalling) {
    
    if (isFalling == false) {
      jumpVelocity = -12; // Initiate jump with upward velocity
    }
  }

}



function resetGame() {
  
  if (gameOverSound.isPlaying()) {
    gameOverSound.stop();
  }
  if (winSound.isPlaying()) {
    winSound.stop();
  }
  // Reset core stats
  lives = 3;
  game_score = 0;

  // Reset character position
  gameChar_x = 50;
  gameChar_y = floorPos_y;

  // Reset states
  isPlummeting = false;
  isFalling = false;
  isLeft = false;
  isRight = false;
  jumpVelocity = 0;

  // Reset all collectables so they reappear
  for (let i = 0; i < collectables.length; i++) {
    collectables[i].isFound = false;
  }
  isGameOverSoundPlayed = false;
  isWinSoundPlayed = false;
  gameOverSound.stop();
  winSound.stop();

  // Restart background music
  if (!bgMusic.isPlaying()) {
    bgMusic.loop();
  }
}

