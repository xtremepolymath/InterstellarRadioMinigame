var goal;
var current_frequency = 0;
var knob_angle = 0;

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
    } else if(event.deltaY < 0) {
        knob_angle -= 10;
        document.getElementById('radio-knob').style.rotate = `${knob_angle}deg`;
    }
}
);

function moveProgress(amt, event) {
    current_progress = current_progress + amt;
    if(current_progress < 0) current_progress = 0;
    else if(current_progress > 635) current_progress = 635;
    document.getElementById("progress-icon").style.transform = "translateX(" + current_progress + "px) rotate(180deg)";

    if(event !== null){
        lastButtonPushed = event.currentTarget.value;
        checkForWin(current_progress, lastButtonPushed);
        increaseDangerLevel();
    }
}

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