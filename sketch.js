let speed, angle, aSpeed, r, g, b, d;
let blueberryball1, blueberryball2;

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);

  angle = 0;
  aSpeed = 5;

  blueberryball1 = new blueberryball(random(width), height);
  blueberryball2 = new blueberryball(width / 2, height / 2);
}

function draw() {
  background(245, 45, 187, 207);

  // ball1
  d = sinMap(23, 44);
  r = sinMap(100, 201);
  g = sinMap(0, 47);
  b = sinMap(199, 255);

  blueberryball1.display(r, g, b, d);
  blueberryball1.unpate(4);
  blueberryball1.keepInCanvas();

  // ball2
  d = sinMap(23, 44);
  r = sinMap(100, 201);
  g = sinMap(0, 47);
  b = sinMap(199, 255);

  blueberryball2.display(r, g, b, d);
  blueberryball2.unpate(9);
  blueberryball2.keepInCanvas();

  angle += aSpeed;
}


class blueberryball {

  constructor(posx, posy) {
    this.x = random(width);
    this.y = random(height);
    this.d = random(44, 23);
    this.xDir = random(-1, 1);
    this.yDir = random(-1, 1);
    this.r = 199;
    this.g = 87;
    this.b = 216;
  }

  display(r, g, b, d) {
    this.r = r;
    this.g = g;
    this.b = b;
    this.d = d;

    fill(this.r, this.g, this.b);
    circle(this.x, this.y, this.d);
    fill(this.r - 33, this.g + 233, this.b + 655);
    circle(this.x + 20, this.y, this.d);
  }

  unpate(s) {
    this.x += this.xDir * s;
    this.y += this.yDir * s;
  }

  keepInCanvas() {
    if (this.x > width || this.x < 0) {
      this.xDir = -this.xDir;
    }
    if (this.y > height || this.y < 0) {
      this.yDir = -this.yDir;
    }
  }
}


function sinMap(start2, stop2) {
  return map(sin(angle), -1, 1, start2, stop2);
}
