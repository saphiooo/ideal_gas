// Ideal Gas Simulation
// Use this simulation to learn the causes and effects of the Ideal Gas Equation
// Author: Zachary Horine
// Secondary Author: Jason Galbraith
// October, 2015
// Rewritten for p5.js with other improvements by Sophia Wang
// October, 2025

// Constants for Simulation: don't change these!
const C = 0;
const I = 1;
const D = 2;

/*
**************************************************************
Change the numbers below to see how it changes the simulation!
**************************************************************
*/

// Decide whether each of the variables is Independent (I),
// Dependent (D), or Constant (C). Only one variable can be D;
// the others can be I or C. D variables will be calculated
// during the simulation.
let volumetype = I;
let molstype = D;
let temperaturetype = C;
let pressuretype = C;

// These variables set the starting and ending values for Independent
// variables. Constants will only use the starting value and will
// ignore the final value. Dependent variables completely ignore
// these values since they are calculated.

// Volume (Size of Container)
let startvolume = 100; // MAX:600 MIN:100
let finalvolume = 400; // MAX:600 MIN:40
// Mols (Number of Particles)
let startmols = 20; // MAX:200 MIN:20
let finalmols = 200; // MAX:200 MIN:20
// Temperature (Speed of Particles)
let starttemperature = 40; // MAX:200 MIN:20
let finaltemperature = 200; // MAX:200 MIN:20
// Pressure
let startpressure = 100; // MAX:600 MIN:100
let finalpressure = 600; // MAX:600 MIN:100

/*
****************************************************************
Below here is the actual simulation. You probably shouldn't mess
with this section. Or at least, you should expect weird results.
****************************************************************
*/

// Universal Gas Constant (Don't Change This)
const R = 8.314;
let numballs;
// Location variables
let locationx = [],
  locationy = [];
// Angle determination variables
let xnorm = [],
  ynorm = [];
// Speed variables
let xspeed = [],
  yspeed = [];

//initialized variables
let coords = new Array(4);
let maximum, minimum, rand, px, py, dir;
let stepcounter = 0,
  numsteps = 1000;
let volumestep, molsstep, tempstep, pressstep;
let pressure = 0,
  startPressure,
  mols,
  temperature,
  volume,
  speed;
let rectx,
  recty = -300;
let rightb,
  leftb,
  topb,
  bottomb,
  maxy = -1;
let preCalculate = 0;
let pressurepointy = new Array(numsteps + 1);
let volumepointy = new Array(numsteps + 1);
let molspointy = new Array(numsteps + 1);
let temperaturepointy = new Array(numsteps + 1);
let speedScale = 2;

// Setup function
function setup() {
  createCanvas(800, 600);
  smooth();
  background(255);
  checkLimits();


  // Ensure only one D variable
  let oneD = false;
  if (volumetype == D) { oneD = true;  }
  if (molstype == D) {
    if (oneD) { molstype = C; } 
    else { oneD = true; }
  }
  if (temperaturetype == D) {
    if (oneD) { temperaturetype = C; } 
    else { oneD = true; }
  }
  if (pressuretype == D) {
    if (oneD) { pressuretype = C; }
    else { oneD = true; }
  }

  // Set up calculations for I and C values.
  if (volumetype == C) {
    volume = startvolume;
    volumestep = 0;
  } else if (volumetype == I) {
    volume = startvolume;
    volumestep = (finalvolume - startvolume) / numsteps;
    preCalculate = max(preCalculate, finalvolume);
  }
  if (molstype == C) {
    mols = startmols;
    molsstep = 0;
    numballs = startmols;
  } else if (molstype == I) {
    mols = startmols;
    molsstep = (finalmols - startmols) / numsteps;
    numballs = max(startmols, finalmols);
    preCalculate = max(preCalculate, finalmols);
  } else if (molstype == D) {
    mols = round((startpressure * startvolume) / (R * starttemperature));
    // let second = round(
    //   (finalpressure * finalvolume) /
    //   (R * finaltemperature));
    // if (first > second) { mols = first; } 
    // else { mols = second; }
    startmols = mols;
    numballs = mols;
  }
  
  if (temperaturetype == C) {
    temperature = starttemperature;
    tempstep = 0;
  } else if (temperaturetype == I) {
    temperature = starttemperature;
    tempstep = (finaltemperature - starttemperature) / numsteps;
    preCalculate = max(preCalculate, finaltemperature);
  }
  if (pressuretype == C) {
    pressure = startpressure;
    pressstep = 0;
  } else if (pressuretype == I) {
    pressure = startpressure;
    pressstep = (finalpressure - startpressure) / numsteps;
    preCalculate = max(preCalculate, finalpressure);
  }
  
  // precalculate maximum number reached for any value
  if (pressuretype == D) {
    if (temperaturetype == I) { 
      preCalculate = max(preCalculate, 
                         startmols * R * max(starttemperature, finaltemperature) / 
                         startvolume); 
    }
    else if (molstype == I) {
      preCalculate = max(preCalculate, 
                         max(startmols, finalmols) * R * starttemperature / 
                         startvolume); 
    }
    else if (volumetype == I) {
      preCalculate = max(preCalculate, 
                        startmols * R * starttemperature /
                        min(startvolume, finalvolume));
    }
  }
  
  if (volumetype == D) {
    if (temperaturetype == I) { 
      preCalculate = max(preCalculate, 
                         startmols * R * max(starttemperature, finaltemperature) / 
                         startpressure); 
    }
    else if (molstype == I) {
      preCalculate = max(preCalculate, 
                         max(startmols, finalmols) * R * starttemperature / 
                         startpressure); 
    }
    else if (pressuretype == I) {
      preCalculate = max(preCalculate, 
                        startmols * R * starttemperature /
                        min(startpressure, finalpressure));
    }
  }
  
  if (molstype == D) {
    if (temperaturetype == I) { 
      preCalculate = max(preCalculate, 
                         startpressure * startvolume / 
                         (R * min(starttemperature, finaltemperature))); 
    }
    else if (pressuretype == I) {
      preCalculate = max(preCalculate, 
                         max(startpressure, finalpressure) * startvolume / 
                         (R * starttemperature)); 
    }
    else if (volumetype == I) {
      preCalculate = max(preCalculate, 
                         startpressure * max(startvolume, finalvolume) / 
                         (R * starttemperature)); 
    }
  }
  
  if (temperaturetype == D) {
    if (pressuretype == I) { 
      preCalculate = max(preCalculate, 
                         max(startpressure, finalpressure) * startvolume / 
                         (R * mols)); 
    }
    else if (molstype == I) {
      preCalculate = max(preCalculate, 
                         startpressure * startvolume / 
                         (R * mols)); 
    }
    else if (volumetype == I) {
      preCalculate = max(preCalculate, 
                         startpressure * max(startvolume, finalvolume) / 
                         (R * mols)); 
    }
  }

  console.log(preCalculate);
  console.log(numballs)
  locationx = new Array(numballs);
  locationy = new Array(numballs);
  ynorm = new Array(numballs);
  xnorm = new Array(numballs);
  yspeed = new Array(numballs);
  xspeed = new Array(numballs);

  placeBalls();
  setDir();
}

// Draw function
function draw() {
  // calculate values for next step
  if (stepcounter < numsteps) {
    // calculate I (and C) values
    if (volumetype != D) { volume = volume + volumestep; }
    if (molstype != D) {
      if (floor(mols) - floor(mols + molsstep) < 0) {
        // add ball to simulation
        relocateBall(floor(mols + molsstep));
      }
      if (floor(mols) - floor(mols + molsstep) > 0) {
        // remove ball from simulation
        locationx[floor(mols + molsstep)] = -10;
        locationy[floor(mols + molsstep)] = -10;
      }
      mols = mols + molsstep;
    }
    if (temperaturetype != D) { temperature += tempstep; }
    if (pressuretype != D) { pressure += pressstep; }
    // calculate D variables
    if (volumetype == D) { volume = (mols * R * temperature) / pressure; } 
    else if (molstype == D) {
      if (floor(mols) - floor((pressure * volume) / (R * temperature)) < 0) {
        // add ball to simulation
        relocateBall(floor(mols + molsstep));
      }
      if (floor(mols) - floor((pressure * volume) / (R * temperature)) > 0) {
        // remove ball from simulation
        locationx[floor(mols + molsstep)] = -10;
        locationy[floor(mols + molsstep)] = -10;
      }
      mols = (pressure * volume) / (R * temperature);
    } 
    else if (temperaturetype == D) { temperature = (pressure * volume) / (R * mols); } 
    else if (pressuretype == D) { pressure = (mols * temperature * R) / volume; }
    volumepointy[stepcounter] = volume;
    molspointy[stepcounter] = mols;
    temperaturepointy[stepcounter] = temperature;
    pressurepointy[stepcounter] = pressure;

    stepcounter++;
  }

  // calculate ymax
  volmax = max(volumepointy.slice(0, stepcounter));
  molsmax = max(molspointy.slice(0, stepcounter));
  tempmax = max(temperaturepointy.slice(0, stepcounter));
  pressmax = max(pressurepointy.slice(0, stepcounter));
  maxy = max(volmax, molsmax, tempmax, pressmax) + 20;

  // calculate speed of particles
  speed = temperature / 100 + speedScale;

  // gas base rectangle
  stroke(0);
  fill(255, 30);
  rectx = round((volume * 13) / 50);
  rect(275, height - 10, rectx, recty);

  drawBalls();
  drawSideRect();
  barGraph();
  lineGraph();
}

function setDir() {
  //set direction of balls in the volume container
  for (let a = 0; a < numballs; a++) {
    //get random direction
    maximum = 360;
    minimum = 0;
    rand = random(minimum, maximum);
    dir = round(rand);

    //set ynorm for angle
    xnorm[a] = cos(dir);
    ynorm[a] = sin(dir);

    yspeed[a] = ynorm[a] * speed;
    xspeed[a] = xnorm[a] * speed;
  }
}

function checkLimits() {
  // Check if input values are between the MAX and MIN
  startvolume = max(startvolume, 100);
  startvolume = min(startvolume, 600);

  finalvolume = max(finalvolume, 100);
  finalvolume = min(finalvolume, 600);

  starttemperature = max(starttemperature, 20);
  starttemperature = min(starttemperature, 200);

  finaltemperature = max(finaltemperature, 20);
  finaltemperature = min(finaltemperature, 200);

  startmols = max(startmols, 20);
  startmols = min(startmols, 200);

  finalmols = max(finalmols, 20);
  finalmols = min(finalmols, 200);

  startpressure = max(startpressure, 20);
  startpressure = min(startpressure, 200);

  finalpressure = max(finalpressure, 100);
  finalpressure = min(finalpressure, 600);
}

function placeBalls() {
  // place balls within the volume box
  for (let a = 0; a < numballs; a++) {
    locationx[a] = -10;
    locationy[a] = -10;
  }
  for (let a = 0; a < mols; a++) {
    //random y position
    maximum = height - 10;
    minimum = height - 310;
    locationy[a] = random(minimum, maximum);

    //random x position
    maximum = 275 + round(startvolume);
    minimum = 275;
    locationx[a] = random(minimum, maximum);
  }
}

function relocateBall(a) {
  // place balls within the volume box
  // random x position
  maximum = rightb;
  minimum = leftb;
  rand = random(minimum, maximum);
  px = round(rand);
  locationx[a] = px;

  // random y position
  maximum = bottomb;
  minimum = topb;
  rand = random(minimum, maximum);
  py = round(rand);
  locationy[a] = py;
}

function drawBalls() {
  // draw balls within the area each frame
  for (let a = 0; a < mols; a++) {
    if (locationx[a] + 10 < leftb && locationy[a] + 10 < topb) {
      print(a);
    }
    // add speed
    yspeed[a] = ynorm[a] * speed;
    xspeed[a] = xnorm[a] * speed;

    // set location variables
    locationx[a] = locationx[a] + xspeed[a];
    locationy[a] = locationy[a] + yspeed[a];

    // set bounds
    rightb = 275 + rectx;
    leftb = 275;
    topb = height - 10 + recty;
    bottomb = height - 10;

    // Keep balls within the area
    if (locationx[a] > rightb || locationx[a] < leftb) { xnorm[a] = xnorm[a] * -1; }
    if (locationy[a] > bottomb || locationy[a] < topb) { ynorm[a] = ynorm[a] * -1; }

    if (locationx[a] > rightb + 5) { locationx[a] = rightb - 5; }
    if (locationx[a] < leftb - 5) { locationx[a] = leftb + 5; }
    if (locationy[a] > bottomb + 5) { locationy[a] = bottomb - 5; }
    if (locationy[a] < topb - 5) { locationy[a] = topb + 5; }

    for (let b = 0; b < mols; b++) {
      let distx = locationx[a] - locationx[b];
      let disty = locationy[a] - locationy[b];
      if (a != b && sqrt(distx * distx + disty * disty) < 10) {
        //bounce
        let tempx = xnorm[b];
        xnorm[b] = xnorm[a];
        xnorm[a] = tempx;
        let tempy = ynorm[b];
        ynorm[b] = ynorm[a];
        ynorm[a] = tempy;
      }
    }

    // Display circle at x location
    stroke(0);
    fill("#124BC4");
    ellipse(locationx[a], locationy[a], 6, 6);
  }
}

function drawSideRect() {
  //draw the rectangles that hide ugly bounces
  // side cover rectangles
  noStroke();
  fill(255);
  rect(0, 0, 275, height);
  rect(0, 0, width, height - 10 + recty);
  rect(0, height - 9, width, height);
  rect(276 + rectx, 0, width, height);
}

function barGraph() {
  // make the bar graph
  //add data to array
  coords[0] = round(pressure);
  coords[1] = round(volume);
  coords[2] = round(mols);
  coords[3] = round(temperature);

  // sets location for each bar, 55 units apart
  for (let x = 0; x < 4; x++) {
    //draws the rectangle for each of the values in the array to corresponding height
    stroke(0);
    if (x == 0) { fill("#DE2828"); }
    if (x == 1) { fill("#3C24DE"); }
    if (x == 2) { fill("#F0E91F"); }
    if (x == 3) { fill("#24DE5A"); }
    rect(x * 55 + 20, height - coords[x] * 400 / preCalculate, 50, coords[x] * 400/preCalculate);
  }

  fill(0);
  //labels
  text("P", 40, height - 5);
  text("V", 95, height - 5);
  text("n", 150, height - 5);
  text("T", 205, height - 5);
  //number labels
  text(coords[0], 30, height - 20);
  text(coords[1], 95, height - 20);
  text(coords[2], 150, height - 20);
  text(coords[3], 205, height - 20);
}

function lineGraph() {
  // make the line graph
  fill(255);
  stroke(255);
  let base = height - 30 + recty;
  rect(275, 0, width - 20, base);
  strokeWeight(3);
  // draw lines
  fill(0);
  stroke(0);
  line(275, 0, 275, base);
  line(275, base, width - 20, base);
  // draw tick marks
  for (let a = 1; a < ceil(maxy / 100); a++) {
    line(270, base - ((a * 100) / maxy) * base, 280, base - ((a * 100) / maxy) * base);
    if (a % 4 == 0) {
      strokeWeight(1);
      text(a * 100, 245, base - ((a * 100) / maxy) * base);
      strokeWeight(3);
    }
  }

  for (let a = 1; a < stepcounter; a++) {
    //pressure line
    stroke("#3C24DE"); //volume
    point(275 + a / 2, base - (volumepointy[a] / maxy) * base);
    stroke("#F0E91F"); //mols
    point(275 + a / 2, base - (molspointy[a] / maxy) * base);
    stroke("#24DE5A"); //temp
    point(275 + a / 2, base - (temperaturepointy[a] / maxy) * base);
    stroke("#DE2828");
    point(275 + a / 2, base - (pressurepointy[a] / maxy) * base);
  }
  strokeWeight(1);

  //start Labels
  text(round(starttemperature), 245, base - (starttemperature / maxy) * base + 5);
  text(round(startvolume), 245, base - (startvolume / maxy) * base + 5);
  text(round(startpressure), 245, base - (startpressure / maxy) * base + 5);
  text(round(startmols), 245, base - (startmols / maxy) * base + 5);

  //final labels
  text(round(volume), 275 + stepcounter / 2, base - (volume / maxy) * base + 5);
  text(round(pressure), 275 + stepcounter / 2, base - (pressure / maxy) * base + 5);
  text(round(temperature), 275 + stepcounter / 2, base - (temperature / maxy) * base + 5);
  text(round(mols), 275 + stepcounter / 2, base - (mols / maxy) * base + 5);

  //x axis
  text("0", 275, base + 15);
  text("1000", 275 + 490, base + 15);
  text("TIME", 275 + 250, base + 15);

  //key
  noStroke();
  fill("#DE2828"); //pressure
  rect(20, 20, 25, 25);
  text("PRESSURE (Pa)", 70, 37);
  fill("#3C24DE"); //volume
  rect(20, 50, 25, 25);
  text("VOLUME (L)", 70, 67);
  fill("#F0E91F"); //mols
  rect(20, 80, 25, 25);
  text("PARTICLES (Mols)", 70, 97);
  fill("#24DE5A"); //temperature
  rect(20, 110, 25, 25);
  text("TEMPERATURE (K)", 70, 127);
}
