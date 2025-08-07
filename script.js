/* VARIABLES */
//shooting star
var x = 0;
var y = 0;
var speed = 10;

/* PRELOAD LOADS FILES */
function preload(){
  
}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(900,700);

background(0,0,128);
}

/* DRAW LOOP REPEATS */
function draw() {
//starry sky
fill(255, 255, 255);
ellipse(100, 100, 10, 10);
ellipse(345, 209, 10, 10);  
ellipse (456, 100, 10, 10);
ellipse(500, 300, 10, 10);
ellipse(700, 100, 10, 10);
ellipse(800, 200, 10, 10);

//moon
fill(255, 255, 255);
ellipse(800, 100, 100, 100);
}

/* FUNCTIONS */
//Shift to Start Button

