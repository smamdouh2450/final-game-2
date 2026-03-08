function drawEnemies()  {
  // enemies
  for (let i = 0; i < enemies.length; i++) {
    enemies[i].update();
    enemies[i].draw();

    // Check if enemy hits player
    let isContact = enemies[i].checkContact(gameChar_x, gameChar_y);
    if (isContact) {
      if (lives > 0) {
        hitSound.play();
        lives -= 1;
        gameChar_x = 50; // Reset player position
        gameChar_y = floorPos_y;
        isPlummeting = false;
        game_score = 0; // Reset score
        break; // Stop checking other enemies for this frame
      }
    }
  }
}
function Enemy(x, y, range) {
  this.x = x;
  this.y = y;
  this.range = range;
  this.currentX = x;
  this.inc = 1;

  // Moves the enemy back and forth
  this.update = function () {
    this.currentX += this.inc;
    if (this.currentX >= this.x + this.range || this.currentX <= this.x) {
      this.inc *= -1;
    }
  };

  // Draws the enemy (a simple desert scorpion shape)
  this.draw = function () {
    // Body
    fill(60, 40, 20); // Dark desert brown
    ellipse(this.currentX, this.y - 8, 20, 12);

    // The Stinger (Tail)
    stroke(60, 40, 20);
    strokeWeight(3);
    noFill();
    // Curves the tail based on the direction it's moving
    if (this.inc > 0) {
      arc(this.currentX - 10, this.y - 15, 15, 20, PI + QUARTER_PI, TWO_PI);
    } else {
      arc(this.currentX + 10, this.y - 15, 15, 20, PI, TWO_PI - QUARTER_PI);
    }

    // The Stinger Point
    fill(255, 0, 0); // Red tip to show it's dangerous
    noStroke();
    ellipse(this.currentX + (this.inc > 0 ? -5 : 5), this.y - 22, 5, 5);

    // Legs
    stroke(60, 40, 20);
    strokeWeight(1);
    line(this.currentX - 10, this.y - 5, this.currentX - 15, this.y);
    line(this.currentX + 10, this.y - 5, this.currentX + 15, this.y);
  };

  // Checks if the player has touched the enemy
  this.checkContact = function (gc_x, gc_y) {
    let d = dist(gc_x, gc_y, this.currentX, this.y);
    if (d < 25) {
      return true;
    }
    return false;
  };
}