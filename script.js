let pointsA, pointsB;
let t = 0, speed = 0.005;

function setup() {
  const canvas = createCanvas(600, 400);
  canvas.parent('canvas-container');

  pointsA = [
    { x: 100, y: 100 },
    { x: -100, y: 100 },
    { x: -100, y: -100 },
    { x: 100, y: -100 },
  ];

  pointsB = [
    { x: 500, y: -200 },
    { x: 400, y: 300 },
    { x: 400, y: 0 },
    { x: 300, y: -200 },
  ];
}

function draw() {
  background(240);
  translate(width / 4, height / 2);

  // Draw Shape A
  stroke(0, 0, 255, 50);
  drawShape(pointsA);

  // Draw Shape B
  stroke(255, 0, 0, 50);
  drawShape(pointsB);

  // Draw Interpolated Shape
  stroke(0, 150, 0);
  strokeWeight(3);
  beginShape();
  for (let i = 0; i < pointsA.length; i++) {
    const interX = lerp(pointsA[i].x, pointsB[i].x, t);
    const interY = lerp(pointsA[i].y, pointsB[i].y, t);
    vertex(interX, interY);
    line(pointsA[i].x, pointsA[i].y, pointsB[i].x, pointsB[i].y);
  }
  endShape(CLOSE);

  t += speed;
  if (t > 1 || t < 0) speed *= -1;

  resetMatrix();
  fill(0);
  noStroke();
  textSize(16);
  text("Interpolation Factor (t): " + nf(t, 1, 2), 20, 20);
}

function drawShape(points) {
  noFill();
  beginShape();
  points.forEach(pt => vertex(pt.x, pt.y));
  endShape(CLOSE);
}