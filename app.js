let hours = 0;
let minutes = 0;
let seconds = 0;

let timer = null

let startBtn = document.getElementById("startBtn");
let stopBtn = document.getElementById("stopBtn");
let resetBtn = document.getElementById("resetBtn");


startBtn.addEventListener("click", start);
stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);
let display = document.getElementById("display");

// start function
function start() {

    if (timer !== null) {
        return
    }

    timer = setInterval(function () {
        seconds++;
        console.log(seconds);

        if (seconds == 60) {
            seconds = 0
            minutes++;
        }

        if (minutes == 60) {
            minutes = 0;
            hours++;
        }

        display.innerHTML = `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

    }, 1000)
}

// stop function
function stop() {
    clearInterval(timer);
    timer = null
}

// reset function
function reset() {
    clearInterval(timer);
    timer = null;
    seconds = 0;
    minutes = 0;
    hours = 0;
    display.innerHTML = "00 :00:00";

}