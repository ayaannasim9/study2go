let timer;
let startTime;
let elapsedTime = 0;
let running = false;

function updateDisplay() {
    let totalSeconds = Math.floor(elapsedTime / 1000);
    let hours = Math.floor(totalSeconds / 3600);
    let minutes = Math.floor((totalSeconds % 3600) / 60);
    let seconds = totalSeconds % 60;

    document.querySelector(".hours").textContent = (hours < 10 ? "0" : "") + hours + ":";
    document.querySelector(".minutes").textContent = (minutes < 10 ? "0" : "") + minutes + ":";
    document.querySelector(".seconds").textContent = (seconds < 10 ? "0" : "") + seconds;
}

function startTimer() {
    if (!running) {
        running = true;
        startTime = performance.now() - elapsedTime; // Adjust for paused time
        timer = requestAnimationFrame(updateTime);
    }
}

function updateTime() {
    if (running) {
        elapsedTime = performance.now() - startTime;
        updateDisplay();
        timer = requestAnimationFrame(updateTime);
    }
}

function stopTimer() {
    running = false;
    cancelAnimationFrame(timer);
}

function resetTimer() {
    running = false;
    cancelAnimationFrame(timer);
    elapsedTime = 0;
    updateDisplay();
}

// Attach event listeners to buttons
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".start button").addEventListener("click", startTimer);
    document.querySelector(".stop button").addEventListener("click", stopTimer);
    document.querySelector(".reset button").addEventListener("click", resetTimer); // Reset button event
});
