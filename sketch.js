/*An experimental clock that shows time through a flower's blooming cycle*/
/*An experimental clock that shows time through a flower's blooming cycle*/

function setup() {
  createCanvas(700, 600);
  angleMode(DEGREES);
}

function draw() {
  //background(lerpColor(color("#A3C2E2"),color("#E4D1BF"),sin(millis()/20000)*0.5+0.5));
  translate(width/2,height/2);
  
  let petals = 8;
  let timeFactor = sin(millis()/2000);
  let petalLength = map(timeFactor, -1, 1,50,150);
  let petalColor = lerpColor(color("#66ccff"), color("#CA91A4"), timeFactor* 0.5+0.5);
  for (let i = 0; i<petals; i++){
    push();
    rotate((360/petals)*i);
    fill(petalColor);
    noStroke();
ellipse(0,petalLength/2,40,petalLength);
    pop();
       }
  
  fill("#C5B689");
  circle(0,0,50);
  stroke(200);
}