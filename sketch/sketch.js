let x = 200;
let y = 150;

let xSpeed = 4;
let ySpeed = 3;

let diameter = 50;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(245);

  // Draw blue ball
  fill(0, 120, 255);
  noStroke();
  circle(x, y, diameter);

  // Move ball
  x += xSpeed;
  y += ySpeed;

  // Bounce off left and right walls
  if (x > width - diameter / 2 || x < diameter / 2) {
    xSpeed *= -1;
  }

  // Bounce off top and bottom walls
  if (y > height - diameter / 2 || y < diameter / 2) {
    ySpeed *= -1;
  }
}