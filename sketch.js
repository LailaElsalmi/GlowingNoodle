let stars = [];
let song;
let amplitude;
let isPlaying = false;

function preload() {
  // Load your audio file
  song = loadSound("e019ca2f-2d3d-4336-a4a7-a086c36a4d6f.mp3");
}

function setup() {
  createCanvas(800, 600, WEBGL);
  amplitude = new p5.Amplitude();

  // Add a mouse click event listener to start audio playback
  canvas = createCanvas(800, 600);
  canvas.mouseClicked(playAudio);

  // Create stars
  for (let i = 0; i < 500; i++) {
    stars.push(createVector(random(-width / 2, width / 2), random(-height / 2, height / 2), random(-200, 200)));
  }
}

function playAudio() {
  if (!isPlaying) {
    song.play();
    isPlaying = true;
  } else {
    song.pause();
    isPlaying = false;
  }
}

function draw() {
  // Set background to a dark color
  background(0);

  // Apply a galaxy-like effect
  translate(0, 0, 0);
 // rotateX(frameCount * 0.01);
 // rotateY(frameCount * 0.01);

  // Get audio amplitude
  let level = amplitude.getLevel();

  // Draw galactic background
  drawGalacticBackground(level);

  // Draw stars
  for (let i = 0; i < stars.length; i++) {
    let size = random(1, 5) * level;
    let brightness = map(size, 0, 5, 50, 255);
    fill(255, brightness);
    noStroke();
    push();
    translate(stars[i].x, stars[i].y, stars[i].z);
    sphere(size);
    pop(100);
  }
}

function drawGalacticBackground(level) {
  noStroke();
  for (let i = -width / 2; i < width / 2; i += 10) {
    for (let j = -height / 2; j < height / 2; j += 10) {
      let xOff = map(i, -width , width , 0, 2);
      let yOff = map(j, -height , height, 0, 2);
      let n = noise(xOff, yOff);
      let size = n * 10 * level;
      let brightness = map(size, 0, 10, 50, 255);
      fill(255, brightness);
      push();
      translate(i, j, -200);
      sphere(size);
      pop();
    }
  }
}
