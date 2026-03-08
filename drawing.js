function drawBackground() {
  background(100, 155, 255);
  let pulse = 0.1 * sin(frameCount * 0.05) * 10;
  noStroke();
  fill(255, 255, 0, 150);
  ellipse(windowWidth - 300, windowHeight - 700, 180 + pulse, 180 + pulse);
  fill(255, 237, 163);
  ellipse(windowWidth - 300, windowHeight - 700, 120, 120);
   fill(255, 255, 255, 180);
  ellipse(windowWidth - 300, windowHeight - 700, 120, 120);
}
function drawScenery() {
  // Floor
  noStroke();
  fill(196, 164, 141);
  rect(0, floorPos_y, 1200, windowHeight - 5);
  rect(1200, floorPos_y, 10000, windowHeight - 5);
  rect(-10000, floorPos_y, 20000, windowHeight - floorPos_y);

  // Sand Dunes
  fill(210, 180, 140);
  arc(400, floorPos_y, 800, 300, PI, TWO_PI);
  arc(900, floorPos_y, 600, 200, PI, TWO_PI);
  arc(-200, floorPos_y, 700, 250, PI, TWO_PI);

   // pyramids
  stroke(0);
  fill(255, 204, 92);
  triangle(pyramid.x_pos, pyramid.y_pos + 332, pyramid.x_pos + 320, pyramid.y_pos + 332, pyramid.x_pos + 160, pyramid.y_pos + 150);
  triangle(pyramid.x_pos + 320, pyramid.y_pos + 332, pyramid.x_pos + 584, pyramid.y_pos + 332, pyramid.x_pos + 452, pyramid.y_pos + 100);
  triangle(pyramid.x_pos + 584, pyramid.y_pos + 332, pyramid.x_pos + 864, pyramid.y_pos + 332, pyramid.x_pos + 724, pyramid.y_pos + 150);
  noStroke();
  fill(255, 223, 127);
  triangle(pyramid.x_pos, pyramid.y_pos + 332, pyramid.x_pos + 320, pyramid.y_pos + 332, pyramid.x_pos + 160, pyramid.y_pos + 180);
  triangle(pyramid.x_pos + 320, pyramid.y_pos + 332, pyramid.x_pos + 584, pyramid.y_pos + 332, pyramid.x_pos + 452, pyramid.y_pos + 130);
  triangle(pyramid.x_pos + 584, pyramid.y_pos + 332, pyramid.x_pos + 864, pyramid.y_pos + 332, pyramid.x_pos + 724, pyramid.y_pos + 180);
  stroke(0);
  fill(204, 153, 0);
  triangle(pyramid.x_pos, pyramid.y_pos + 332, pyramid.x_pos + 320, pyramid.y_pos + 332, pyramid.x_pos + 160, pyramid.y_pos + 315);
  triangle(pyramid.x_pos + 320, pyramid.y_pos + 332, pyramid.x_pos + 584, pyramid.y_pos + 332, pyramid.x_pos + 452, pyramid.y_pos + 300);
  triangle(pyramid.x_pos + 584, pyramid.y_pos + 332, pyramid.x_pos + 864, pyramid.y_pos + 332, pyramid.x_pos + 724, pyramid.y_pos + 315);
  // pyramid details
  fill(255, 204, 92);
  stroke(0);
  line(pyramid.x_pos + 160, pyramid.y_pos + 150, pyramid.x_pos + 160, pyramid.y_pos + 315);
  line(pyramid.x_pos + 452, pyramid.y_pos + 100, pyramid.x_pos + 452, pyramid.y_pos + 300);
  line(pyramid.x_pos + 724, pyramid.y_pos + 150, pyramid.x_pos + 724, pyramid.y_pos + 315);
  
  // camel
  noStroke();
  fill(153, 102, 51);
  // body
  ellipse(-60, 370, 120, 60);
  // hump
  ellipse(-60, 360, 60, 60);
  // neck
  rect(-20, 320, 20, 50);
  // head
  ellipse(2, 320, 45, 25);
  // legs
  rect(-100, 390, 10, 45);
  rect(-80, 390, 10, 45);
  rect(-35, 390, 10, 45);
  rect(-15, 380, 10, 55);
  // tail
  noStroke();
  fill(153, 102, 51);
  triangle(-110, 360, -170, 400, -110, 380);
  // facial features
  fill(0);
  ellipse(6, 315, 5, 5);
  fill(255, 153, 51);
  ellipse(15, 325, 8, 5);

   // cactus
  noStroke();
  fill(0, 153, 0);
  rect(1100, 350, 30, 82);
  rect(1065, 370, 100, 20);
  rect(1145, 340, 20, 50);
  rect(1065, 340, 20, 50);
  ellipse(1115, 350, 30, 30);
  stroke(0);
}
function drawClouds() {
  for (let i = 0; i < cloud.length; i++) {
    noStroke();
    fill(255);
    ellipse(cloud[i].x_pos + 70, cloud[i].y_pos + 20, cloud[i].size + 50, cloud[i].size);
     ellipse(cloud[i].x_pos + 150, cloud[i].y_pos + 20, cloud[i].size + 50, cloud[i].size);
    ellipse(cloud[i].x_pos + 110, cloud[i].y_pos, cloud[i].size + 50, cloud[i].size);
    ellipse(cloud[i].x_pos + 410, cloud[i].y_pos + 40, cloud[i].size + 50, cloud[i].size);
    ellipse(cloud[i].x_pos + 490, cloud[i].y_pos + 40, cloud[i].size + 50, cloud[i].size);
    ellipse(cloud[i].x_pos + 450, cloud[i].y_pos + 20, cloud[i].size + 50, cloud[i].size);

    cloud[i].x_pos += cloud[i].speed;
    // Wrapping logic
    if (cloud[i].x_pos > gameChar_x + width) cloud[i].x_pos = gameChar_x - width;
  }
}
function drawGameCharacter() {
    //the game character
  if (keyIsDown(LEFT_ARROW) && isFalling) {
    // add your jumping-left code
    // legs
    fill(224, 155, 85);
    // left leg
    rect(gameChar_x - 3, gameChar_y - 30, 6, 20);
    // right leg
    rect(gameChar_x - 3, gameChar_y - 30, 6, 20);
    // body
    fill(80, 80, 80);
    rect(gameChar_x - 6, gameChar_y - 55, 12, 26, 4);
    // arms
    fill(255, 224, 189);
    // left arm
    rect(gameChar_x - 1, gameChar_y - 60, 5, 18, 2);
    // right arm
    rect(gameChar_x - 4, gameChar_y - 60, 5, 18, 2);
    // head
    fill(255, 224, 189);
    ellipse(gameChar_x, gameChar_y - 65, 20, 22);
    // eyes
    fill(0);
    ellipse(gameChar_x - 5, gameChar_y - 66, 3.5, 3.5);
    // hair
    fill(40);
    arc(gameChar_x, gameChar_y - 70, 18, 12, 3.2, 0);
  }
  else if (keyIsDown(RIGHT_ARROW) && isFalling) {
    // add your jumping-right code
    // legs
    fill(224, 155, 85);
    // left leg
    rect(gameChar_x - 4, gameChar_y - 30, 6, 20);
    // right leg
    rect(gameChar_x - 4, gameChar_y - 30, 6, 20);
    // body
    fill(80, 80, 80);
    rect(gameChar_x - 6, gameChar_y - 55, 12, 26, 4);
    // arms
    fill(255, 224, 189);
    // left arm
    rect(gameChar_x - 4, gameChar_y - 60, 5, 18, 2);
    // right arm
    rect(gameChar_x + 1, gameChar_y - 60, 5, 18, 2);
    // head
    fill(255, 224, 189);
    ellipse(gameChar_x, gameChar_y - 65, 20, 22);
    // eyes
    fill(0);
    ellipse(gameChar_x + 5, gameChar_y - 66, 3.5, 3.5);
    // hair
    fill(40);
    arc(gameChar_x, gameChar_y - 70, 18, 12, 3.2, 0);
  }
  else if (keyIsDown(LEFT_ARROW)) {
    // add your walking left code
    // legs
    fill(224, 155, 85);
    // left leg
    rect(gameChar_x - 3, gameChar_y - 20, 6, 20);
    // right leg
    rect(gameChar_x - 3, gameChar_y - 20, 6, 20);
    // body
    fill(80, 80, 80);
    rect(gameChar_x - 6, gameChar_y - 45, 12, 26, 4);
    // arms
    fill(255, 224, 189);
    // left arm
    rect(gameChar_x - 1, gameChar_y - 43, 5, 18, 2);
    // right arm
    // head
    fill(255, 224, 189);
    ellipse(gameChar_x, gameChar_y - 55, 20, 22);
    // eyes
    fill(0);
    ellipse(gameChar_x - 5, gameChar_y - 56, 3.5, 3.5);
    // hair
    fill(40);
    arc(gameChar_x, gameChar_y - 60, 18, 12, 3.2, 0);
  }
  else if (keyIsDown(RIGHT_ARROW)) {
    // add your walking right code
    // legs
    fill(224, 155, 85);
    // left leg
    rect(gameChar_x - 3, gameChar_y - 20, 6, 20);
    // right leg
    rect(gameChar_x - 3, gameChar_y - 20, 6, 20);
    // body
    fill(80, 80, 80);
    rect(gameChar_x - 6, gameChar_y - 45, 12, 26, 4);
    // arms
    fill(255, 224, 189);
    // left arm
    rect(gameChar_x - 4, gameChar_y - 43, 5, 18, 2);
    // right arm
    // head
    fill(255, 224, 189);
    ellipse(gameChar_x, gameChar_y - 55, 20, 22);
    // eyes
    fill(0);
    ellipse(gameChar_x + 5, gameChar_y - 56, 3.5, 3.5);
    // hair
    fill(40);
    arc(gameChar_x, gameChar_y - 60, 18, 12, 3.2, 0);
  }
  else if (isFalling || isPlummeting) {
    // add your jumping facing forwards code
    // legs
    fill(224, 155, 85);
    // left leg
    rect(gameChar_x - 7, gameChar_y - 30, 6, 20);
    // right leg
    rect(gameChar_x + 1, gameChar_y - 30, 6, 20);
    // body
    fill(80, 80, 80);
    rect(gameChar_x - 10, gameChar_y - 55, 20, 26, 4);
    // arms
    fill(255, 224, 189);
    // left arm
    rect(gameChar_x - 16, gameChar_y - 65, 5, 20, 2);
    // right arm
    rect(gameChar_x + 11, gameChar_y - 65, 5, 20, 2);
    // head
    fill(255, 224, 189);
    ellipse(gameChar_x, gameChar_y - 65, 20, 22);
    // eyes
    fill(0);
    ellipse(gameChar_x - 4, gameChar_y - 66, 3.5, 3.5);
    ellipse(gameChar_x + 4, gameChar_y - 66, 3.5, 3.5);
    // hair
    fill(40);
    arc(gameChar_x, gameChar_y - 70, 18, 12, 3.2, 0);
  }
  else {
    //Standing, facing frontwards
    // legs
    fill(224, 155, 85);
    // left leg
    rect(gameChar_x - 7, gameChar_y - 20, 6, 20);
    // right leg
    rect(gameChar_x + 1, gameChar_y - 20, 6, 20);
    // body
    fill(80, 80, 80);
    rect(gameChar_x - 10, gameChar_y - 45, 20, 26, 4);
    // arms
    fill(255, 224, 189);
    // left arm
    rect(gameChar_x - 15, gameChar_y - 43, 5, 18, 2);
    // right arm
    rect(gameChar_x + 10, gameChar_y - 43, 5, 18, 2);
    // head
    fill(255, 224, 189);
    ellipse(gameChar_x, gameChar_y - 55, 20, 22);
    // eyes
    fill(0);
    ellipse(gameChar_x - 4, gameChar_y - 56, 3.5, 3.5);
    ellipse(gameChar_x + 4, gameChar_y - 56, 3.5, 3.5);
    // hair
    fill(40);
    arc(gameChar_x, gameChar_y - 60, 18, 12, 3.2, 0);
  }
 
}