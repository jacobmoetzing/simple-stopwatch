let milliseconds = 0; // zählt Hundertstelsekunden (0–99)
let seconds = 0;
let minutes = 0;
let counter = null; // null = Uhr steht

function pad(number) {
  return String(number).padStart(2, "0");
}

function updateDisplay() {
  document.getElementById("milliseconds").textContent = pad(milliseconds);
  document.getElementById("seconds").textContent = pad(seconds);
  document.getElementById("minutes").textContent = pad(minutes);
}

function startTimer() {
  if (counter !== null) return; // läuft schon

  counter = setInterval(() => {
    milliseconds++;
    if (milliseconds === 100) {
      milliseconds = 0;
      seconds += 1;
    }
    if (seconds === 60) {
      seconds = 0;
      minutes += 1;
    }
    updateDisplay();
  }, 10);
}

function stopTimer() {
  clearInterval(counter);
  counter = null;
}

function resetTimer() {
  stopTimer();
  milliseconds = 0;
  seconds = 0;
  minutes = 0;
  updateDisplay();
}

// Start ist in index.html über onclick verbunden
document.getElementById("stop").addEventListener("click", stopTimer);
document.getElementById("reset").addEventListener("click", resetTimer);
