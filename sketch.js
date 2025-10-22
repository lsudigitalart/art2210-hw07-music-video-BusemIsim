let song;
let back;
let amp;
let ellipseSize;
let level;
let fft;
let bg;
let song2;
let song3;
let song4;
let song5;
let bgremaster;

//SONG I USED IS HELL IN GLASS BY YOUSEI TEIKOKU!!!!

function preload (){
  song = loadSound('hell2.mp3')
  back = loadImage("bg1.png")
  bg = loadImage("backgrounf.jpg")
  bgremaster = loadImage('bgbig.jpg')
  song2 = loadSound('autoscopy.mp3')
  song3 = loadSound('mandala.mp3')
  song4 = loadSound('hellinglass.mp3')
  song5 = loadSound('RIFF.mp3')
 

}


function setup() {
  createCanvas(1807, 2337);


  amp = new p5.Amplitude();
  fft = new p5.FFT();
  ellipseSize = 100;


}

function draw() {
  background(0);
  image(bgremaster,0,0);
fft.analyze();

  // Get average energy for 3 frequency bands
  let bass = fft.getEnergy("bass");     // 20–140 Hz
  let mid = fft.getEnergy("mid");       // 140–4000 Hz
  let treble = fft.getEnergy("treble"); // 4000–20000 Hz


    fill(0)
  stroke(201, 55, 55)
  strokeWeight(4);

  ellipse(900,250, bass*1.2)



  fill(0)
  stroke(52, 45, 128)
  strokeWeight(10);

  ellipse(900,250, treble*1.8)
  


  
  
   fill(201, 55, 55);

  level = amp.getLevel();
  ellipseSize = map(level, 0 , 2, 0, 900);
  noStroke()
  ellipse(900, 250, ellipseSize);
 




  }


function mousePressed(){
  song.play();
}
