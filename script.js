var goal;
var current_frequency = 0;
var knob_angle = 0;
var dial_pos = 0;
var dial_increments = 2;
var station_detection_range = 3; // number of "notches" before and after a station crossfading happens

const audioContext = new AudioContext();
const oscList = [];

let sineTerms = new Float32Array([0, 0, 1, 0, 1]);
let cosineTerms = new Float32Array(sineTerms.length);
let customWaveform = audioContext.createPeriodicWave(cosineTerms, sineTerms);


let mainGainNode = audioContext.createGain();
mainGainNode.connect(audioContext.destination);
mainGainNode.gain.value = 1;

const keyboard = document.getElementById('keyboard');

let isPlaying = false;

// Load audio instances
const static = new Audio('static.mp3');
static.loop = true;

const firefly = new Audio('Sonny Rhodes - The Ballad Of Serenity(Extended).mp3')
firefly.loop = true;
firefly.volume = 0;

const starwars = new Audio('Star Wars Main Theme (Full).mp3')
starwars.loop = true;
starwars.volume = 0;

const cantina = new Audio('Cantina Band.mp3')
cantina.loop = true;
cantina.volume = 0;

const odyssey = new Audio('2001 A Space Odyssey Opening in 1080 HD.mp3')
odyssey.loop = true;
odyssey.volume = 0;

const battlestar = new Audio('Battlestar Galactica (1978) Theme.mp3')
battlestar.loop = true;
battlestar.volume = 0;

const carl = new Audio('Carl Sagan - Pale Blue Dot.mp3')
carl.loop = true;
carl.volume = 0;

const drwho = new Audio('Doctor Who Theme.mp3')
drwho.loop = true;
drwho.volume = 0;

const elton = new Audio('Elton John - Rocket Man (Audio).mp3')
elton.loop = true;
elton.volume = 0;

const sinatra = new Audio('Frank Sinatra - Fly Me To The Moon (Audio) ft. Count Basie And His Orchestra.mp3')
sinatra.loop = true;
sinatra.volume = 0;

const quest = new Audio('Galaxy Quest Soundtrack 01 - The Classic TV Theme.mp3')
quest.loop = true;
quest.volume = 0;

const masseffect = new Audio('Mass Effect 1 - Start menu.mp3')
masseffect.loop = true;
masseffect.volume = 0;

const portal = new Audio('Portal 2 Core 1 The Space Core ALL QUOTES.mp3')
portal.loop = true;
portal.volume = 0;

const bowie = new Audio('Space Oddity (2009 Remaster).mp3')
bowie.loop = true;
bowie.volume = 0;

const picard = new Audio('Classic TV Theme Star Trek - TNG (Full Stereo).mp3')
picard.loop = true;
picard.volume = 0;

const tank = new Audio('Tank!.mp3')
tank.loop = true;
tank.volume = 0;

const mandalorian = new Audio('The Mandalorian - Main Theme Ludwig Göransson.mp3')
mandalorian.loop = true;
mandalorian.volume = 0;

const tyson = new Audio('The Most Astounding Fact - Neil deGrasse Tyson.mp3')
tyson.loop = true;
tyson.volume = 0;

const xfiles = new Audio('X Files - Theme Song.mp3')
xfiles.loop = true;
xfiles.volume = 0;

const audio_files = [
  static,
  firefly,
  mandalorian,
  quest,
  tyson,
  bowie,
  masseffect,
  sinatra,
  carl,
  xfiles,
  drwho,
  picard,
  cantina,
  odyssey,
  tank,
  starwars,
  elton,
  battlestar,
  portal
]

const station_positions = [
  0,
  60,
  90,
  120,
  150,
  180,
  240,
  270,
  300,
  330,
  360,
  390,
  450,
  480,
  510,
  540,
  570,
  600,
  630
]

// Audio to get
// Star wars theme  DONE
// Cantina song   DONE
// Star Trek TNG   DONE
// Original Star Trek theme?
// Space oddity   DONE
// Rocket man DONE
// Mass effect menu   DONE
// Carl Sagan Monologue   DONE
// X-files   DONE
// Battlestart Gallactica Theme (1978)   DONE
// Doctor Who theme   DONE
// Mandalorian theme   DONE
// Galaxy Quest theme?
// NDT Monologue https://www.youtube.com/watch?v=9D05ej8u-gU  DONE
// 2001 orchestral piece   DONE
// Firefly theme   DONE
// Portal 2 Space Core   DONE


var color_array = [
  "#f62121",
  "#f67621",
  "#dfa914",
  "#e1f621",
  "#53f621",
  "#009439",
  "#21ddf6",
  "#2196f6",
  "#2521f6",
  "#6c21f6",
  "#ff53da",
  "#f62168",
  "#960000"
]

const noteFreq = [
      233.08,
      246.94,
      261.63,
      277.18,
      293.66,
      311.13,
      329.63,
      349.23,
      369.99,
      392,
      415.3,
      440,
      466.16
  ];

document.addEventListener('keypress', function(event){
    if(event.key == "`"){
        toggleFullScreen();
    }
});

function toggleFullScreen(){
    if(!document.fullscreenElement){
        document.documentElement.requestFullscreen();
    }
}

document.addEventListener('wheel', event => {
    if(event.deltaY > 0){
        knob_angle += 10;
        
        document.getElementById('radio-knob').style.rotate = `${knob_angle}deg`;
        if(dial_pos < 655){
            dial_pos += dial_increments;
            document.getElementById('dial-indicator').style.transform = "translateX(" + dial_pos + "px)";
        }
    } else if(event.deltaY < 0) {
        knob_angle -= 10;
        
        document.getElementById('radio-knob').style.rotate = `${knob_angle}deg`;
        if(dial_pos > 0){
            dial_pos -= dial_increments;
            document.getElementById('dial-indicator').style.transform = "translateX(" + dial_pos + "px)";
        }
    }

    checkCurrentStation();
}
);


function checkForWin(current_progress){

    if(current_progress === goal) {
        if(lastButtonPushed !== lastActionGoal){
            console.log("You must end on a different action");
            return;
        }

        hackNumber += 1;

        console.log(hackNumber);
        if(hackNumber < 4){
            window.location.href = 'hack' + hackNumber + '.html';
        } else {
            window.location.href = 'win.html';
        }
    }
}

// When I press a synth button, I need to return the index of it in the keyboard array

document.addEventListener('mousedown', event => {

  if(event.target.id === "off"){
    document.getElementById("off").style.display = "none";
    document.getElementById("on").style.display = "block";
    playAllAudio();
  }

  if(event.target.id === "on"){
    document.getElementById("on").style.display = "none";
    document.getElementById("off").style.display = "block";
    pauseAllAudio();
  }

  if(event.target.className === 'synth-button'){
    //const index = Array.from(event.target.parentElement.children).indexOf(event.target);
    notePressed(event);
    event.target.addEventListener("mouseleave", noteReleased);
  }

  if(event.target.className === "reset-button"){
    if(!isPlaying){
      document.getElementById("played-notes-container").replaceChildren();
    }
  }

  if(event.target.className === "play-button"){
    if(!isPlaying){
      playPlayedNotes();
    }
  }
});

document.addEventListener('mouseup', event => {
  if(event.target.className === 'synth-button'){
    noteReleased(event);
  }
});

function playAllAudio(){
  for(var i = 0; i < audio_files.length; i++){
    audio_files[i].play();
  }
  //static.play();
  //firefly.play();
}

function pauseAllAudio(){
  for(var i = 0; i < audio_files.length; i++){
    audio_files[i].pause();
  }
}

function checkCurrentStation(){

  let closest_station_index = -1;
  let distance_from_station = 0

  //Range of crossfade (gives two notches of crossfade before and after plus clean notch)
  let min_range = dial_pos - (dial_increments * station_detection_range);
  let max_range = dial_pos + (dial_increments * station_detection_range);

  for(var i=0; i<=station_detection_range*2;i++){
    closest_station_index = station_positions.indexOf(dial_pos + (dial_increments * station_detection_range) - (dial_increments*i));
    distance_from_station = i - (station_detection_range);
    console.log(distance_from_station);
    if(closest_station_index > 0){ break; }
  }

  if(closest_station_index === -1 || closest_station_index === 0){
    audio_files[0].volume = 1;
    for(var j = 1; j < audio_files.length; j++){
      audio_files[j].volume = 0;
    }
  } else {
    if(Math.abs(distance_from_station) === 3){
      audio_files[closest_station_index].volume = 0.25;
      audio_files[0].volume = 0.75;
    } else if(Math.abs(distance_from_station) === 2){
      audio_files[closest_station_index].volume = 0.5;
      audio_files[0].volume = 0.5;
    } else if(Math.abs(distance_from_station) === 1){
      audio_files[closest_station_index].volume = 0.75;
      audio_files[0].volume = 0.25;
    } else if(Math.abs(distance_from_station) === 0){
      audio_files[closest_station_index].volume = 1;
      audio_files[0].volume = 0;
    } else {
      audio_files[0].volume = 1;
      for(var j = 1; j < audio_files.length; j++){
        audio_files[j].volume = 0;
      }
    }
    
  }
}

function playTone(freq) {
  const osc = audioContext.createOscillator();
  osc.connect(mainGainNode);
  osc.type = "triangle";

  osc.frequency.value = freq;
  osc.start();

  return osc;
}

function notePressed(event) {

  const index = Array.from(event.target.parentElement.children).indexOf(event.target);

  if (event.buttons & 1) {
    const dataset = event.target.dataset;

    if (!dataset["pressed"]) {
      oscList[index] = playTone(dataset["frequency"]);
      dataset["pressed"] = "yes";

      // Add note to played notes array
      if(document.getElementById("played-notes-container").children.length <= 11){
        addPlayedNoteElement(index);
      }
    }
  }
  
}

function noteReleased(event) {

  const index = Array.from(event.target.parentElement.children).indexOf(event.target);

  const dataset = event.target.dataset;

  if (dataset && dataset["pressed"]) {

    if (oscList[index]) {
      oscList[index].stop();
      delete oscList[index];
      delete dataset["pressed"];
    }
  }
}

function addPlayedNoteElement(index) {
  let playedNotesContainer = document.getElementById("played-notes-container");
  const noteElem = document.createElement("div");
  noteElem.className = "played-note";
  noteElem.dataset["index"] = index;
  noteElem.style.background = color_array[index];

  playedNotesContainer.appendChild(noteElem);
}

function playNoteWithDelay(i, freq){
  setTimeout(function() { 
    oscList[i] = playTone(freq);
  }, 500 * i);

  setTimeout(function() { 
    oscList[i].stop();
    delete oscList[i];
  }, (500 * i)+200);
}

function playPlayedNotes(){

  const curPlayedNotes = document.getElementById("played-notes-container").children;

  for(var i=0; i<curPlayedNotes.length;i++){
    isPlaying = true;
    var curFreq = noteFreq[curPlayedNotes[i].dataset["index"]];
    playNoteWithDelay(i, curFreq);

    if(i === curPlayedNotes.length - 1){
      setTimeout(function() { isPlaying = false}, (500 * i)+200);
    }
  }
}