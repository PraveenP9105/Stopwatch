let startTime = 0;
let elapsed = 0;
let timerInterval = null;
let isRunning = false;
let lapTimes = []

const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapList = document.getElementById('lapList');

startBtn.addEventListener('click', start);
stopBtn.addEventListener('click', stop);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', lap);

function start(){
    if(!isRunning){
        startTime = Date.now() - elapsed;
        timerInterval = setInterval(updateDisplay, 10);
        isRunning = true;
        startBtn.disabled = true;
        stopBtn.disabled = false;
    }
}

function stop() {
    clearInterval(timerInterval);
    isRunning = false;
    startBtn.disabled = false;

}

function reset(){
    clearInterval(timerInterval);
    elapsed = 0;
    isRunning = false;
    lapTimes = [];
    lapList.innerHTML = "";
    display.textContent = '00 : 00 . 00';
    startBtn.disabled = false;
}

function updateDisplay(){
    elapsed = Date.now() - startTime;
    const totalSeconds = Math.floor(elapsed / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((elapsed % 1000) / 10);
    display.textContent = `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')} . ${String(milliseconds).padStart(2, '0')}`;
}

function lap() {
    if (!isRunning) return;
    let previousTotal = lapTimes.length > 0 ? lapTimes[lapTimes.length - 1] : 0;
    let lapTime = elapsed - previousTotal;
    lapTimes.push(elapsed);
    const lapDiv = document.createElement("div");
    lapDiv.classList.add("lap-row");
    lapDiv.innerHTML = `
        <span>${String(lapTimes.length).padStart(2, "0")}</span>
        <span>${formatTime(lapTime)}</span>
        <span>${formatTime(elapsed)}</span>`;
    lapList.prepend(lapDiv);
}

function formatTime(ms) {
  let minutes = Math.floor(ms / 60000);
  let seconds = Math.floor((ms % 60000) / 1000);
  let milliseconds = Math.floor((ms % 1000) / 10);
  return (
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0") +
    "." +
    String(milliseconds).padStart(2, "0")
  );
}