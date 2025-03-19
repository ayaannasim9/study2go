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
    // const timeInSeconds=Number((elapsedTime/60000).toPrecision(1)); //this is for two decimal places
    const timeInSeconds=Math.floor(elapsedTime/60000);
    elapsedTime = 0;
    updateDisplay();

    const userId = localStorage.getItem("userId");
    if (!userId) {
        alert("Please log in again.");
        return;
    }

    // Send the timer data to the backend
    fetch("/timer/save-time", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            userId: userId,
            timeData: [timeInSeconds], // Send the time as an array
        }),
    })
    .then(response => response.json())
    .then(data => {
        if (data.message === "Timer data saved successfully.") {
            console.log("Timer data saved:", data);
        } else {
            console.error("Error saving timer data:", data.message);
        }
    })
    .catch(error => {
        console.error("An error occurred while saving timer data:", error);
    });
}

// Attach event listeners to buttons
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".start button").addEventListener("click", startTimer);
    document.querySelector(".stop button").addEventListener("click", stopTimer);
    document.querySelector(".reset button").addEventListener("click", resetTimer); // Reset button event
});
